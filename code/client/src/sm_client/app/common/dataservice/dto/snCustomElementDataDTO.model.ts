import { CustomElementDataDTO } from '../dto/customElementDataDTO.model';
import { SnAssetCustomDataSaveDTO } from '../dto/snAssetCustomDataSaveDTO.model';
export interface SnCustomElementDataDTO extends CustomElementDataDTO {
    snTransHistSnsn?: number;
    serialNum?: string;
    rStatus?: string;
    recordAssetData?: SnAssetCustomDataSaveDTO[];
}