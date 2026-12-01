import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import tls from "node:tls";
import { afterEach, describe, expect, it } from "vitest";
import { tlsOptions } from "../src/core/tls.js";

const PEM = `-----BEGIN CERTIFICATE-----
MIIBszCCAVmgAwIBAgIUFakeFakeFakeFakeFakeFakeFakeFakewCgYIKoZIzj0E
-----END CERTIFICATE-----
`;

let dir: string | undefined;

afterEach(() => {
  if (dir) fs.rmSync(dir, { recursive: true, force: true });
  dir = undefined;
});

function caFile(text: string): string {
  dir = fs.mkdtempSync(path.join(os.tmpdir(), "termix-ca-"));
  const file = path.join(dir, "ca.pem");
  fs.writeFileSync(file, text);
  return file;
}

describe("tlsOptions", () => {
  it("leaves the defaults alone without a CA file", () => {
    expect(tlsOptions({ insecureTls: false })).toEqual({});
  });

  it("adds the CA file to the built-in roots instead of replacing them", () => {
    const options = tlsOptions({ insecureTls: false, caFile: caFile(PEM) });
    expect(options.rejectUnauthorized).toBeUndefined();
    expect(options.ca).toContain(PEM);
    expect(options.ca?.length).toBe(tls.rootCertificates.length + 1);
  });

  it("turns checking off when told to be insecure", () => {
    expect(tlsOptions({ insecureTls: true, caFile: caFile(PEM) })).toEqual({
      rejectUnauthorized: false,
    });
  });

  it("names the file when it can't be read or holds no certificate", () => {
    expect(() =>
      tlsOptions({ insecureTls: false, caFile: "/nope/ca.pem" }),
    ).toThrow(/TERMIX_CA_FILE \/nope\/ca\.pem/);
    expect(() =>
      tlsOptions({ insecureTls: false, caFile: caFile("hello") }),
    ).toThrow(/no PEM certificate/);
  });
});
