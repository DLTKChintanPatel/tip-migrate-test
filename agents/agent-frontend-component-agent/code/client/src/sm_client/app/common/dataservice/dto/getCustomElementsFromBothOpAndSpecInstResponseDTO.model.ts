import { BaseDTO } from '../dto/baseDTO.model';
import { CustomElementDTO } from '../dto/customElementDTO.model';
export interface GetCustomElementsFromBothOpAndSpecInstResponseDTO extends BaseDTO {
    customElementsFromOpAndSpecInst?: CustomElementDTO[];
}