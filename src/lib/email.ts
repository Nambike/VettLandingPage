import { SESv2Client, SendEmailCommand } from "@aws-sdk/client-sesv2";

let sesClient: SESv2Client | null = null;
let sesClientKey: string | null = null;

function getSesClient(): SESv2Client {
  const region = process.env.AWS_REGION;
  if (!region) {
    throw new Error("Missing required environment variable: AWS_REGION");
  }

  const accessKeyId = process.env.AWS_ACCESS_KEY_ID;
  const secretAccessKey = process.env.AWS_SECRET_ACCESS_KEY;
  const sessionToken = process.env.AWS_SESSION_TOKEN;

  const currentKey = `${region}:${accessKeyId ?? ""}:${sessionToken ?? ""}`;
  if (!sesClient || sesClientKey !== currentKey) {
    const config: ConstructorParameters<typeof SESv2Client>[0] = { region };

    if (accessKeyId && secretAccessKey) {
      config.credentials = {
        accessKeyId,
        secretAccessKey,
        ...(sessionToken ? { sessionToken } : {}),
      };
    }

    sesClient = new SESv2Client(config);
    sesClientKey = currentKey;
  }

  return sesClient;
}

export interface SendEmailInput {
  from?: string;
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
  replyTo?: string | string[];
}

export async function sendEmail({
  from,
  to,
  subject,
  html,
  text,
  replyTo,
}: SendEmailInput): Promise<{ messageId?: string }> {
  const fromAddress = from ?? process.env.SES_FROM_EMAIL ?? "no-reply@joinvett.com";
  const toAddresses = Array.isArray(to) ? to : [to];
  const replyToAddresses = replyTo
    ? Array.isArray(replyTo)
      ? replyTo
      : [replyTo]
    : undefined;

  const client = getSesClient();
  const command = new SendEmailCommand({
    FromEmailAddress: fromAddress,
    Destination: {
      ToAddresses: toAddresses,
    },
    ...(replyToAddresses ? { ReplyToAddresses: replyToAddresses } : {}),
    Content: {
      Simple: {
        Subject: {
          Data: subject,
          Charset: "UTF-8",
        },
        Body: {
          Html: {
            Data: html,
            Charset: "UTF-8",
          },
          ...(text
            ? {
                Text: {
                  Data: text,
                  Charset: "UTF-8",
                },
              }
            : {}),
        },
      },
    },
  });

  const response = await client.send(command);
  return { messageId: response.MessageId };
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
