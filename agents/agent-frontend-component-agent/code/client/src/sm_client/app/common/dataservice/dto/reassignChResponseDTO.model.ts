import { BaseDTO } from '../dto/baseDTO.model';
import { ChIdentification } from '../domain/chIdentification.model';
export interface ReassignChResponseDTO extends BaseDTO {
    chRecord?: ChIdentification;
}