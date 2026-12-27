import { ServerClient } from 'postmark'

export const getPostmarkClient = () => {
  if (!process.env.POSTMARK_API_KEY) {
    console.error(
      'POSTMARK_API_KEY is not set. Unable to send forgot password email.',
    )
    throw new Error('Mail service is not configured on this server.')
  }

  return new ServerClient(process.env.POSTMARK_API_KEY)
}

/**
 * Returns the send from email address used by Postmark emails.
 * Uses POSTMARK_FROM_EMAIL environment variable if set.
 * Defaults to 'support@ladderly.io'
 *
 * @returns The configured sender email address for the app.
 */
export const getPostmarkFrom = () =>
  process.env.POSTMARK_FROM_EMAIL || 'support@ladderly.io'
