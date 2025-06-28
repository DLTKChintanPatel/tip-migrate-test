import { BaseDTO } from "./baseDTO.model";
import { Nonconform } from '../domain/nonconform.model';

export interface FindFormNCResponseDTO extends BaseDTO {
    nonconformanceList?: (Nonconform)[];
}