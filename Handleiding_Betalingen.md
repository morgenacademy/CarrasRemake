# Payment Configuration Guide

The iDeal payment integration is fully implemented in the code! To make it work live, you need to configure the API Key in Netlify.

## Steps

1.  **Get Mollie API Key**
    - Log in to [Mollie.com](https://www.mollie.com/).
    - Go to **Developers > API Keys**.
    - Copy the **Test API Key** (starts with `test_`) or **Live API Key** (starts with `live_`).

2.  **Add to Netlify**
    - Log in to [Netlify](https://app.netlify.com/).
    - Select your site.
    - Go to **Site settings > Build & deploy > Environment variables**.
    - Click **Add a variable**.
    - **Key**: `MOLLIE_API_KEY`
    - **Value**: (Paste your Mollie key here)
    - Click **Create variable**.

3.  **Redeploy**
    - Trigger a new deploy (or wait for the next push) for the environment variable to take effect on the function.

## Testing
- Once the key is set, the "Buffet reserveren en betalen" button will redirect you to a real Mollie payment screen (test mode).

## 4. Going Live (Livegang)
Wanneer je klaar bent om echte betalingen te ontvangen:

1.  **Mollie Dashboard**: Kopieer je **Live API Key** (begint met `live_`).
2.  **Netlify Dashboard**:
    - Ga naar **Site settings > Build & deploy > Environment variables**.
    - Zoek de variabele `MOLLIE_API_KEY`.
    - Klik op **Edit** en vervang de test-sleutel door de live-sleutel.
    - Sla op.
3.  **Redeploy**: Ga naar de **Deploys** tab en kies "Trigger deploy" om de nieuwe sleutel te activeren.

*Let op: Met de Live key worden er echte betalingen afgeschreven!*
