import { BaseDTO } from '../dto/baseDTO.model';
import { ProgramCodeAccessBusinessUnitDTO } from '../dto/programCodeAccessBusinessUnitDTO.model';
export interface LoginIdProgramCodeAccessAllBusinessUnitsResponseDTO extends BaseDTO {
    programCodeAccessBusinessUnitList?: ProgramCodeAccessBusinessUnitDTO[];
}