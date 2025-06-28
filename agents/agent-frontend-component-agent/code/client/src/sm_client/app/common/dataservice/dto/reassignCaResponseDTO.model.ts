import { BaseDTO } from '../dto/baseDTO.model';
import { Correct } from '../domain/correct.model';
export interface ReassignCaResponseDTO extends BaseDTO {
    caRecord?: Correct;
}