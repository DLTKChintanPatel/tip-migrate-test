import { BaseDTO } from '../dto/baseDTO.model';
import { ProgramCodeAccessHistoryDTO } from '../dto/programCodeAccessHistoryDTO.model';
export interface LoginIdProgramCodeAccessHistoryResponseDTO extends BaseDTO {
    programCodeAccessHistoryData?: ProgramCodeAccessHistoryDTO[];
}