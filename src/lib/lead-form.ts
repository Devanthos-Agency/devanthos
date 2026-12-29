// Client-side validation + EmailJS submit shared by the lead forms (/contacto and /empresa/socios).
import emailjs from 'emailjs-com';
import { ic } from '@/data/site';

type Rule = (v: string) => true | string;
/** Server-translated copy, read from the form's `data-msg`. */
type Msg = Record<string, string>;

/**
 * The form needs: `data-msg` (sending, failed, thanks, received, home, homeHref, lang + the rules' errors),
 * a `.field` wrapper with an `.err` per validated input, a `[role="status"]` and the inputs name, email and company.
 */
export function leadForm(id: string, makeRules: (M: Msg) => Record<string, Rule>, message: (val: (n: string) => string, M: Msg) => string) {
    const form = document.getElementById(id) as HTMLFormElement;
    const M: Msg = JSON.parse(form.dataset.msg!);
    const rules = makeRules(M);
    const val = (n: string) => String(new FormData(form).get(n) ?? '');
    const fieldOf = (n: string) => form.querySelector(`[name="${n}"]`)!.closest<HTMLElement>('.field')!;
    const check = (n: string) => {
        const res = rules[n](val(n));
        const f = fieldOf(n);
        const bad = res !== true;
        f.toggleAttribute('data-err', bad);
        f.querySelector('.err')!.textContent = bad ? res : '';
        f.querySelectorAll('input,textarea').forEach((el) => el.setAttribute('aria-invalid', String(bad)));
        return !bad;
    };
    Object.keys(rules).forEach((n) =>
        form.querySelectorAll(`[name="${n}"]`).forEach((el) => {
            const recheck = () => fieldOf(n).hasAttribute('data-err') && check(n);
            el.addEventListener('blur', recheck);
            el.addEventListener('input', recheck);
            el.addEventListener('change', () => check(n));
        })
    );

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!Object.keys(rules).map(check).every(Boolean)) {
            form.querySelector<HTMLElement>('[data-err] input, [data-err] textarea')?.focus();
            return;
        }
        const btn = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
        const status = form.querySelector<HTMLElement>('[role="status"]')!;
        btn.disabled = true;
        status.textContent = M.sending;
        try {
            // Same EmailJS template as the legacy Contact.tsx (fullName/email/companyName/employeeCount/message).
            // The message body stays in Spanish (it's for the team); `Idioma` tells which site the lead came from.
            await emailjs.send(
                import.meta.env.PUBLIC_EMAILJS_SERVICE_ID,
                import.meta.env.PUBLIC_EMAILJS_TEMPLATE_ID,
                {
                    fullName: val('name').trim(),
                    email: val('email').trim(),
                    companyName: val('company').trim(),
                    employeeCount: '',
                    message: message(val, M),
                },
                import.meta.env.PUBLIC_EMAILJS_USER_ID
            );
        } catch (err) {
            console.error('Error al enviar el formulario:', err);
            btn.disabled = false;
            status.textContent = M.failed;
            return;
        }
        const first = val('name').trim().split(' ')[0];
        form.innerHTML = `<div class="col-span-full grid justify-items-center gap-4 px-6 py-24 text-center" role="status" tabindex="-1">
            <span class="grid size-14 place-items-center rounded-full bg-brand text-white [&_svg]:size-[26px]">${ic('check')}</span>
            <h2 class="font-display text-h3 leading-[1.15] tracking-[-0.01em]">${M.thanks}, ${first.replace(/[<>&"]/g, '')}.</h2>
            <p class="text-muted">${M.received}</p>
            <a href="${M.homeHref}" class="ulink text-brand">${M.home} ${ic('arrow')}</a>
        </div>`;
        form.querySelector<HTMLElement>('[role="status"]')?.focus();
    });
}

export const isName: (msg: string) => Rule = (msg) => (v) => v.trim().length >= 2 || msg;
export const isEmail: (msg: string) => Rule = (msg) => (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || msg;
export const isLong: (msg: string) => Rule = (msg) => (v) => v.trim().length >= 20 || msg;
