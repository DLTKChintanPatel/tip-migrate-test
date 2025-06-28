import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface RecordAssetNumberValidationRequestDTO extends BaseRequestDTO {
    assetInputType?: string;
    assetNumber?: string;
    allowedAssetNumberOrFamily?: string[];
    elementId?: number;
    subElementId?: string;
}