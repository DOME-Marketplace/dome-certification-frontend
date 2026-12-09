export interface CompliancesStandards {
  id: number;
  standard: string;
  description: string;
}

export interface CompliancesToValidate {
  standardId: number;
  standard: string;
  description: string;
  profileId: number;
  hash: string;
}

export interface IssuerCompliance {
  hash: string;
  scope: string;
  standard: string;
}
export interface IssuerPOCompany {
  address: string;
  commonName: string;
  country: string;
  email: string;
  id: string;
  organization: string;
}

export interface IssuerProduct {
  productId: string;
  productNam: string;
  productVersion: string;
}

export interface Compliances {
  id: number;
  complianceProfile: ComplianceProfile;
  complianceStandard: CompliancesStandards;
}
export interface ComplianceProfile {
  id: number;
  fileName: string;
  url: string;
  hash: string;
  uploadedAt?: string | null;
  // 'SELF_ATTESTATION_JSON' when the backend read the document as a self-attestation sent as JSON.
  documentKind?: string | null;
  selfAttestation?: SelfAttestationSummary | null;
}

// What the backend read from a self-attestation sent as JSON (the Marketplace form, or a JSON
// recreated from a signed PDF).
export interface SelfAttestationSummary {
  schemaVersion?: string | null;
  formVersion?: string | null;
  rulesVersion?: string | null;
  date?: string | null;
  signatoryName?: string | null;
  signatoryEmail?: string | null;
  signatoryCapacity?: string | null;
  companyLegalName?: string | null;
  companyVatId?: string | null;
  offeringName?: string | null;
  productSpecificationId?: string | null;
  // criterion code (e.g. 'CS-20') -> 'yes' | 'no', in form order
  answers: Record<string, string>;
  remarks?: Record<string, string>;
  declarationsAccepted?: boolean | null;
  sourceFile?: string | null;
  sourceSha256?: string | null;
  warnings: string[];
}

// A criterion the certifier did not accept as covered by a given certificate (e.g. the certificate's
// scope excludes the site or service on offer). Sent with the validation; the reason is required.
// Self-attestation answers can't be overridden: they are the provider's signed declaration.
export interface CertificateOverride {
  criterionCode: string;
  complianceProfileId: number;
  certificate: string;
  reason: string;
}
