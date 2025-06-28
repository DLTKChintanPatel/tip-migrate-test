import { BaseDTO } from '../dto/baseDTO.model';
import { ProgramCodeAccessLoginIdDTO } from '../dto/programCodeAccessLoginIdDTO.model';
export interface LoginIdProgramCodeAccessResponseDTO extends BaseDTO {
    programCodeAccessLoginIdList?: ProgramCodeAccessLoginIdDTO[];
}