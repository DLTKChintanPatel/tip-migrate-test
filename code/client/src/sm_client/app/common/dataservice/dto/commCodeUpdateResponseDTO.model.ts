import { BaseDTO } from '../dto/baseDTO.model';
import { GCommCode } from '../domain/gCommCode.model';
export interface CommCodeUpdateResponseDTO extends BaseDTO {
    commRecord?: GCommCode;
}