import { BaseDTO } from '../dto/baseDTO.model';
import { GtCalResult } from '../domain/gtCalResult.model';
export interface GtCalResultResponseDTO extends BaseDTO {
    calResults?: GtCalResult[];
}