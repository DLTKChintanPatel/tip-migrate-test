import { GtRrHeader } from "../domain/gtRrHeader.model";

export interface GageRRAnalysisObjDTO extends GtRrHeader {
    toolDesc?: string;
    toolType?: string;
}