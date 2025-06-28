import { ApqVoidDTO } from './apqVoidDTO.model';
import { BaseDTO } from './baseDTO.model';


export interface ApqVoidDataResponseDTO extends BaseDTO {
    list?: ApqVoidDTO [];
}