import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { RecordAssetNumberValidationRequestDTO } from '../dto/recordAssetNumberValidationRequestDTO.model';
export interface ValidateAllRecordAssetElementDataRequestDTO extends BaseRequestDTO {
    recordAssets?: RecordAssetNumberValidationRequestDTO[];
}