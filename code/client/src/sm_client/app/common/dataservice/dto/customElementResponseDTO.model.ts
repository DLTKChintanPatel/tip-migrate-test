import { BaseDTO } from '../dto/baseDTO.model';
import { CustomElementDTO } from '../dto/customElementDTO.model';
export interface CustomElementResponseDTO extends BaseDTO {
    customElement?: CustomElementDTO;
}