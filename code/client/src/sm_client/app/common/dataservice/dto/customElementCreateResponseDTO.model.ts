import { BaseDTO } from '../dto/baseDTO.model';
import { CustomElementDTO } from '../dto/customElementDTO.model';
export interface CustomElementCreateResponseDTO extends BaseDTO {
    element?: CustomElementDTO;
    success?: boolean;
}