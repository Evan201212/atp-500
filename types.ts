export interface DroneComponent {
  category: string;
  name: string;
  reason: string;
}

export interface DroneBuild {
  title: string;
  description: string;
  estimatedPrice: string;
  components: DroneComponent[];
  compatibleDrones: string[];
}

export interface GroundingChunk {
  web?: {
    uri: string;
    title: string;
  };
}

export interface AIResponse {
  build: DroneBuild | null;
  sources: GroundingChunk[];
  rawText?: string;
}
