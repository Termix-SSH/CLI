import fs from "node:fs";
import tls from "node:tls";
import type { CliConfig } from "./config.js";

/**
 * TLS options for talking to the server. TERMIX_CA_FILE (or --ca-file) adds
 * the roots in that PEM file to the built-in ones, for servers behind a
 * private CA. TERMIX_INSECURE_TLS turns checking off instead.
 */
export function tlsOptions(config: Pick<CliConfig, "insecureTls" | "caFile">): {
  rejectUnauthorized?: false;
  ca?: string[];
} {
  if (config.insecureTls) return { rejectUnauthorized: false };
  if (!config.caFile) return {};
  let pem: string;
  try {
    pem = fs.readFileSync(config.caFile, "utf8");
  } catch (error) {
    throw new Error(
      `Could not read TERMIX_CA_FILE ${config.caFile}: ${(error as Error).message}`,
      { cause: error },
    );
  }
  if (!pem.includes("-----BEGIN CERTIFICATE-----")) {
    throw new Error(
      `TERMIX_CA_FILE ${config.caFile} has no PEM certificate in it.`,
    );
  }
  return { ca: [...tls.rootCertificates, pem] };
}
