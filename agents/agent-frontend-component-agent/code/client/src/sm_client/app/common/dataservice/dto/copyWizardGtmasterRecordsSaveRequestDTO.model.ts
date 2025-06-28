import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GtMasterRequestDTO } from '../dto/gtMasterRequestDTO.model';
export interface CopyWizardGtmasterRecordsSaveRequestDTO extends BaseRequestDTO {
    copyWizardGtMasterRecordList?: GtMasterRequestDTO[];
}