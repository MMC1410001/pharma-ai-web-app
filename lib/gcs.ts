// lib/gcs.ts
import { Storage } from '@google-cloud/storage';
import path from 'path';

const GCP_CREDENTIALS = {
  "type": process.env.type,
  "project_id": process.env.project_id,
  "private_key_id": process.env.private_key_id,
  "private_key": process.env.private_key!.replace(/\\n/g, '\n'),
  "client_email": process.env.client_email,
  "client_id": process.env.client_id,
  "auth_uri": process.env.auth_uri,
  "token_uri": process.env.token_uri,
  "auth_provider_x509_cert_url": process.env.auth_provider_x509_cert_url,
  "client_x509_cert_url": process.env.client_x509_cert_url,
  "universe_domain": process.env.universe_domain
}
const credentials = GCP_CREDENTIALS;
// console.log('Private key raw:', JSON.stringify(process.env.private_key));
// console.log('Private key parsed:', JSON.stringify(process.env.private_key!.replace(/\\n/g, '\n')));
const storage = new Storage({
    credentials,
    projectId: credentials.project_id,
  });
  

const bucketName = 'acmeai_pharma_audios';

export const generateSignedUrl = async (fileName: string): Promise<string> => {
  const options = {
    version: 'v4' as const,
    action: 'read' as const,
    expires: Date.now() + 15 * 60 * 1000, // 15 minutes
  };

  const [url] = await storage
    .bucket(bucketName)
    .file(fileName)
    .getSignedUrl(options);

  return url;
};
