import { BaseDTO } from '../dto/baseDTO.model';
import { ProgramLoginRelDTO } from '../dto/programLoginRelDTO.model';
export interface ProgramNcrApprovalDataResponseDTO extends BaseDTO {
    programNcrApprovalData?: ProgramLoginRelDTO[];
}