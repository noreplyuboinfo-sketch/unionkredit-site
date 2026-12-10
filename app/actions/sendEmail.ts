'use server';

import { Resend } from 'resend';
import { formatCurrency, getLocaleConfig } from '@/lib/locales';
import { LOAN_CONSTANTS } from '@/lib/loan';

const resend = new Resend(process.env.RESEND_API_KEY);

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function sendEmailAction(formData: {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  amount: number;
  months: number;
  purpose?: string;
  locale?: string;
}) {
  try {
    const {
      firstName,
      lastName,
      email,
      phone,
      amount,
      months,
      purpose = '',
      locale = 'de',
    } = formData;

    if (
      !firstName?.trim() ||
      !lastName?.trim() ||
      !email?.trim() ||
      !phone?.trim() ||
      Number.isNaN(amount) ||
      Number.isNaN(months) ||
      amount < LOAN_CONSTANTS.MIN_AMOUNT ||
      amount > LOAN_CONSTANTS.MAX_AMOUNT ||
      months < LOAN_CONSTANTS.MIN_MONTHS ||
      months > LOAN_CONSTANTS.MAX_MONTHS
    ) {
      return { success: false, error: 'Données de formulaire invalides.' };
    }

    if (!process.env.RESEND_API_KEY) {
      console.warn("RESEND_API_KEY manquante. L'e-mail n'a pas été envoyé.");
      return { success: false, error: 'Clé API manquante' };
    }

    const cfg = getLocaleConfig(locale);
    const formattedAmount = formatCurrency(amount, cfg.code);
    const safeFirstName = escapeHtml(firstName.trim());
    const safeLastName = escapeHtml(lastName.trim());
    const safeEmail = escapeHtml(email.trim());
    const safePhone = escapeHtml(phone.trim());
    const safePurpose = purpose.trim() ? escapeHtml(purpose.trim()) : '—';

    const { data, error } = await resend.emails.send({
      from: 'Union-Kredit Form <contact@unionkredit.pro>',
      to: 'info@unionkredit.pro',
      replyTo: email.trim(),
      subject: `[${cfg.shortLabel} · ${cfg.currencyCode}] Demande de prêt - ${firstName.trim()} ${lastName.trim()}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; background-color: #f8fafc; padding: 24px; border: 1px solid #e2e8f0; border-radius: 10px; color: #0f172a;">
          <h2 style="color: #1e3a8a; margin: 0 0 16px 0; font-size: 20px;">Nouvelle demande de prêt (${cfg.country})</h2>
          <p style="margin: 6px 0;"><strong>Nom complet :</strong> ${safeFirstName} ${safeLastName}</p>
          <p style="margin: 6px 0;"><strong>E-mail :</strong> ${safeEmail}</p>
          <p style="margin: 6px 0;"><strong>Téléphone :</strong> ${safePhone}</p>
          <p style="margin: 6px 0;"><strong>Pays / Langue :</strong> ${cfg.country} (${cfg.shortLabel} · ${cfg.currencyCode})</p>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
          <h3 style="color: #0f172a; margin: 0 0 12px 0; font-size: 16px;">Détails souhaités</h3>
          <p style="margin: 6px 0;"><strong>Montant :</strong> ${escapeHtml(formattedAmount)}</p>
          <p style="margin: 6px 0;"><strong>Durée :</strong> ${months} mois</p>
          <p style="margin: 6px 0;"><strong>Objet / Message :</strong> ${safePurpose}</p>
        </div>
      `,
    });

    if (error) {
      console.error('Resend API Error:', error);
      return { success: false, error: error.message };
    }

    return { success: true, data };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Une erreur est survenue';
    console.error('Server Action Error:', err);
    return { success: false, error: message };
  }
}
