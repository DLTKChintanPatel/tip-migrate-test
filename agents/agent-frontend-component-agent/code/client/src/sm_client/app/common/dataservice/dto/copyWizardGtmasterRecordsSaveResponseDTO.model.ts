import { BaseDTO } from '../dto/baseDTO.model';
import { GtMasterResponseDTO } from '../dto/gtMasterResponseDTO.model';
export interface CopyWizardGtmasterRecordsSaveResponseDTO extends BaseDTO {
    responseList?: GtMasterResponseDTO[];
}