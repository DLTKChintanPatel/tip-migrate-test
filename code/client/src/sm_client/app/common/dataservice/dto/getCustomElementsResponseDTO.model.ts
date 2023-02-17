import { BaseDTO } from '../dto/baseDTO.model';
import { CustomElementDTO } from '../dto/customElementDTO.model';
export interface GetCustomElementsResponseDTO extends BaseDTO {
    elements?: CustomElementDTO[];
}