import { BaseDTO } from '../dto/baseDTO.model';
import { GLocationCodes } from '../domain/gLocationCodes.model';
export interface SaveLocationCodeResponseDTO extends BaseDTO {
    locCode?: GLocationCodes;
}