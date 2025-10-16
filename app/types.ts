export interface ThreatDetails {
  subject: string;
  sender: string;
}

export interface Threat {
  id: string;
  timestamp: string;
  type: "Phishing" | "Malware" | "Spam";
  status: "Quarantined" | "Blocked";
  risk_score: number;
  details: ThreatDetails;
}

export interface ThreatData {
  summary: {
    emails_scanned: number;
    threats_detected: number;
    quarantined_items: number;
  };
  threats: Threat[];
}
