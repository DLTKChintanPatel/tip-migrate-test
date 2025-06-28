import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { CustomElementGetRequestDTO } from '../dto/customElementGetRequestDTO.model';
export interface GetCustomElementsInBatchRequestDTO extends BaseRequestDTO {
    requestDTOs?: CustomElementGetRequestDTO[];
}