import { BaseDTO } from '../dto/baseDTO.model';
import { NcGeneralProgramDataDTO } from '../dto/ncGeneralProgramDataDTO.model';
export interface ProgramListResponseDTO extends BaseDTO {
    programList?: NcGeneralProgramDataDTO[];
}