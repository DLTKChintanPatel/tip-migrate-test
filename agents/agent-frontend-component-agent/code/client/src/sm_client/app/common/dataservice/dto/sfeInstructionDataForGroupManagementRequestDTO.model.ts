import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { SFEInstructionDataRequestDTO } from '../dto/sFEInstructionDataRequestDTO.model';
export interface SfeInstructionDataForGroupManagementRequestDTO extends BaseRequestDTO {
    requestDTOs?: SFEInstructionDataRequestDTO[];
}