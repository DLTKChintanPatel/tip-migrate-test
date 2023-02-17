import { BaseDTO } from '../dto/baseDTO.model';
import { SnCustomData } from '../domain/snCustomData.model';
import { SnAssetCustomData } from '../domain/snAssetCustomData.model';
export interface CustomElementGetSaveDataResponseDTO extends BaseDTO {
    customElementsData?: SnCustomData[];
    assetCustomData?: SnAssetCustomData[];
}