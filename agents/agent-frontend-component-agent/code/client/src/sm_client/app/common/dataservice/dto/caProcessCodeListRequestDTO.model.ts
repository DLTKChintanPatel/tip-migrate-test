import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CaProcessCodeListRequestDTO extends BaseRequestDTO {
    caType?: string;
    useCaToProcess?: string;
}