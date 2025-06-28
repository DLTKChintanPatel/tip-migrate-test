import { SpRIRate } from '../domain/spRIRate.model';
import { SpQuality } from '../domain/spQuality.model';
import {BaseInterface} from "./baseInterface.model";
export interface SpRIQuality extends SpRIRate , BaseInterface {
    qualityPieces?: SpQuality;
    qualityLots?: SpQuality;
    totalDefects?: number;
    totalQty?: number;
    totalOpportunityCount?: number;
    dpmo?: number;
}