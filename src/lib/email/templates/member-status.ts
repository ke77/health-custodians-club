import 'server-only'
import type { Email } from '@/lib/email/resend'
import { box, escapeHtml, p, wrap } from '@/lib/email/layout'
import type { EmailedStatus } from '@/lib/config/application-status'


/*
  DRAFT copy, for the club to review before it is relied on. sent from the dashboard when an admin moves an
  application to accepted, rejected or waitlisted (docs/04, O10). no fees, no dates and no interview promised.
*/

type Input = { name: string; reference: string }
type ActionLink = { label: string; href: string }

const firstName = (name: string) => name.trim().split(/\s+/)[0] || name
const whatsappInviteUrl = 'https://chat.whatsapp.com/EStbFsc1QVv6s87jvLx99t?s=cl&p=a&mlu=4&ilr=4&iam=2'

function build(input: Input, subject: string, paragraphs: string[], actionLink?: ActionLink): Email {
  const first = firstName(input.name)
  const htmlBody =
    p(`Hello ${escapeHtml(first)},`) +
    paragraphs.map((text) => p(escapeHtml(text))).join('') +
    (actionLink
      ? p(
          `<a href="${escapeHtml(actionLink.href)}" style="color:#1f5a57;">${escapeHtml(actionLink.label)}</a>`,
        )
      : '') +
    box(escapeHtml(input.reference)) +
    p('Warm regards,<br>The Health Custodians Club team.')
  return {
    subject,
    html: wrap(htmlBody),
    text:
      `Hello ${first},\n\n${paragraphs.join('\n\n')}` +
      (actionLink ? `\n\n${actionLink.label}: ${actionLink.href}` : '') +
      `\n\nYour reference: ${input.reference}\n\nWarm regards,\nThe Health Custodians Club team`,
  }
}

export function statusEmail(status: EmailedStatus, input: Input): Email {
  switch (status) {
    case 'accepted':
      return build(input, 'Welcome to the Health Custodians Club', [
        'We are glad to tell you that your application to join the Health Custodians Club has been accepted. Welcome.',
        'We will email you again with the details of what happens next. Please keep an eye on your inbox, and on your spam folder too.',
        'If you have any questions in the meantime, reply to this email and quote your reference number.',
      ], {
        label: 'Join the Health Custodians Club WhatsApp group:',
        href: whatsappInviteUrl,
      })
    case 'rejected':
      return build(input, 'Your application to the Health Custodians Club', [
        'Thank you for applying to join the Health Custodians Club, and for the time you put into your application.',
        'After reading it carefully, we are not able to offer you a place in this cohort. This is not a judgement of your potential. You are welcome to apply again when applications next open.',
        'We would be glad to have you follow the club’s work in the meantime.',
      ])
    case 'waitlisted':
      return build(input, 'Your application to the Health Custodians Club', [
        'Thank you for applying to join the Health Custodians Club.',
        'We have placed your application on our waiting list. That means we could not offer you a place in this round, but we would like to keep your application in view. If a place becomes available we will contact you by email.',
        'You do not need to do anything for now.',
      ])
  }
}
