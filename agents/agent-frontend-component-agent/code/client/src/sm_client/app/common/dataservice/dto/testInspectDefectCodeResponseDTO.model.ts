import { BaseDTO } from '../dto/baseDTO.model';
import { GDefectCodes } from '../domain/gDefectCodes.model';
import { GOperation } from '../domain/gOperation.model';
export interface TestInspectDefectCodeResponseDTO extends BaseDTO {
    defectCodesList?: GDefectCodes[];
    gOperation?: GOperation;
}