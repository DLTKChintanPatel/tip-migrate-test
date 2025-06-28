import { BaseDTO } from '../dto/baseDTO.model';
import { CmRecord } from '../domain/cmRecord.model';
export interface CmListForEscResponseDTO extends BaseDTO {
    cmList?: CmRecord[];
}