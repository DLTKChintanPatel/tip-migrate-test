import { BaseDTO } from '../dto/baseDTO.model';
import { GDefectCodes } from '../domain/gDefectCodes.model';
export interface GDefectCodesListDTO extends BaseDTO {
    defectCodeList?: GDefectCodes[];
}