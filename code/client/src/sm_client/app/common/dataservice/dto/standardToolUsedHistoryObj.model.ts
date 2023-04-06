import { GtCalStdUsedHist } from '../domain/gtCalStdUsedHist.model';
export interface StandardToolUsedHistoryObj extends GtCalStdUsedHist {
    toolDesc?: string;
}