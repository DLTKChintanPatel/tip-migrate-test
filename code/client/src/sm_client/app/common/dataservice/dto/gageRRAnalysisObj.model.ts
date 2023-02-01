import { GtRrHeader } from '../domain/gtRrHeader.model';
export interface GageRRAnalysisObj extends GtRrHeader {
    toolDesc?: string;
    toolType?: string;
}