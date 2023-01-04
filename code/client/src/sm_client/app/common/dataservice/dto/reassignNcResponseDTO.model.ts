import { BaseDTO } from '../dto/baseDTO.model';
import { Nonconform } from '../domain/nonconform.model';
export interface ReassignNcResponseDTO extends BaseDTO {
    ncRecord?: Nonconform;
}