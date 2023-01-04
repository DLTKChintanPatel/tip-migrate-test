import { BaseDTO } from './baseDTO.model';
import { GClassCode } from '../domain/gClassCode.model';

export interface ClassCodeUpdateResponseDTO extends BaseDTO {
    classCode?: GClassCode;
}