import { SnCustomData } from '../domain/snCustomData.model';
import { SnAssetCustomData } from '../domain/snAssetCustomData.model';
export interface StepCustomElementSaveDataDTO {
    stepSn?: number;
    customElementData?: SnCustomData[];
    assetCustomData?: SnAssetCustomData[];
}