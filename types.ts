
export interface PlantAnalysis {
  species: string;
  status: 'Healthy' | 'Diseased' | 'Stressed';
  diseaseName?: string;
  confidence: number;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  description: string;
  bioSentinelScore: number; // 0-100 environmental risk index
  environmentalFactors: {
    moisture: string;
    temperatureRisk: string;
    spreadRisk: string;
  };
  soilContext: {
    ph: string;
    nitrogen: string;
    phosphorus: string;
    potassium: string;
    recommendation: string;
  };
  weatherContext: {
    condition: string;
    temp: string;
    humidity: string;
    impact: string;
  };
  treatmentPlan: {
    immediate: string[];
    preventative: string[];
    recovery: string[];
  };
  regenerativePath: string; // Unique "Green" treatment recommendation
}

export interface ScanHistory {
  id: string;
  timestamp: number;
  image: string;
  analysis: PlantAnalysis;
}

export interface FarmerNotification {
  id: string;
  title: string;
  message: string;
  type: 'critical' | 'warning' | 'info' | 'success';
  timestamp: number;
  read: boolean;
  actionLabel?: string;
}

export enum AppTab {
  SCANNER = 'scanner',
  DASHBOARD = 'dashboard',
  ENVIRONMENT = 'environment',
  ENCYCLOPEDIA = 'encyclopedia'
}
