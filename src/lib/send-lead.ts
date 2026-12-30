// The app stores the lead and sends the emails with Resend (team notice + reply). Its CORS only allows the
// production origins plus the ones in its LEADS_ALLOWED_ORIGINS, so localhost and previews fail unless listed there.
const ENDPOINT = 'https://app.devanthos.com/api/leads';

/** Throws unless the app accepted the lead. `undefined` fields are left out of the JSON. */
export async function sendLead(lead: { type: 'partner' | 'contact' | 'budget'; lang: string; website_confirm: string } & Record<string, unknown>) {
    const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(lead),
    });
    if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
}
