import { BaseDTO } from '../dto/baseDTO.model';
import { GProcessCodes } from '../domain/gProcessCodes.model';
export interface GProcessCodeResponseDTO extends BaseDTO {
    processCode?: GProcessCodes;
}