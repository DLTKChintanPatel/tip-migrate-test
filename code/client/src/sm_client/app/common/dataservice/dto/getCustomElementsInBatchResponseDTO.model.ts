import { BaseDTO } from '../dto/baseDTO.model';
import { CustomElementGetResponseDTO } from '../dto/customElementGetResponseDTO.model';
export interface GetCustomElementsInBatchResponseDTO extends BaseDTO {
    responseDTOList?: CustomElementGetResponseDTO[];
}