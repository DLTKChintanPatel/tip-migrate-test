import { BaseDTO } from '../dto/baseDTO.model';
import { GProcessCodes } from '../domain/gProcessCodes.model';
export interface ProcessCodeListDTO extends BaseDTO {
    processCodesList?: GProcessCodes[];
}