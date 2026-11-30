// Owner-confirmed contract facts; examples are documentation only, never executed.
export const IBS_DOCS_URL = "https://api.icommunitylabs.com/v2/docs";
export const ibsContract = {
  openapi: "3.1.0",
  version: "2.0.0",
  server: "https://api.icommunitylabs.com/v2",
  authentication: "JWT Bearer",
  evidence: { create: "POST /evidences", contentType: "multipart/form-data", required: ["title"], optional: ["files", "text", "signatures"], responseStatus: 201, responseFields: ["id", "link"], asynchronous: true },
  retrieval: ["GET /evidences", "GET /evidences/{id}", "GET /events", "GET /events/{id}", "GET /signatures/{id}/evidences"],
  signature: { create: "POST /signatures", responseFields: ["signature_id", "URL"], identity: "POST /signatures/identity", requiresEnabledAccount: true, otherwiseStatus: 403 },
  pagination: "cursor",
  hashType: "string",
  webhooks: ["evidence.certified", "signature.verification.success", "signature.verification.failed"],
} as const;

export const evidenceTextExample = `curl --request POST 'https://api.icommunitylabs.com/v2/evidences' \\
  --header 'Authorization: Bearer <JWT_BEARER_TOKEN>' \\
  --form 'title=<EVIDENCE_TITLE>' \\
  --form 'text=<TEXT_TO_CERTIFY>'`;

export const evidenceFileExample = `curl --request POST 'https://api.icommunitylabs.com/v2/evidences' \\
  --header 'Authorization: Bearer <JWT_BEARER_TOKEN>' \\
  --form 'title=<EVIDENCE_TITLE>' \\
  --form 'files=@<LOCAL_FILE_PATH>'`;

export const evidencePollingExample = `curl --request GET 'https://api.icommunitylabs.com/v2/evidences/<RETURNED_EVIDENCE_ID>' \\
  --header 'Authorization: Bearer <JWT_BEARER_TOKEN>'`;

export const eventHistoryExample = `curl --request GET 'https://api.icommunitylabs.com/v2/events' \\
  --header 'Authorization: Bearer <JWT_BEARER_TOKEN>'`;