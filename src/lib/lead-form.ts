// Client-side validation + submit shared by the lead forms (/contacto and /empresa/socios).
import { ic } from '@/data/site';

// The app sends the emails with Resend (team notice + auto-reply). Its CORS only allows the production origins
// plus the ones in its LEADS_ALLOWED_ORIGINS, so localhost and previews fail unless they are listed there.
const ENDPOINT = 'https://app.devanthos.com/api/leads';

type Rule = (v: string) => true | string;
/** Server-translated copy, read from the form's `data-msg`. */
type Msg = Record<string, string>;

/**
 * The form needs: `data-msg` (sending, failed, thanks, received, home, homeHref, lang + the rules' errors),
 * a `.field` wrapper with an `.err` per validated input, a `[role="status"]` and the inputs name, email, company,
 * desc and website_confirm (honeypot, must stay empty). Optional: site, service, budget.
 */
export function leadForm(id: string, type: 'partner' | 'contact', makeRules: (M: Msg) => Record<string, Rule>) {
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
            const opt = (n: string) => val(n).trim() || undefined; // undefined = left out of the JSON
            const res = await fetch(ENDPOINT, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    type,
                    lang: M.lang,
                    name: val('name').trim(),
                    email: val('email').trim(),
                    company: opt('company'),
                    site: opt('site'),
                    service: opt('service'),
                    budget: opt('budget'),
                    message: val('desc').trim(),
                    website_confirm: val('website_confirm'),
                }),
            });
            if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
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
