import { RequestDTO } from '../dto/requestDTO.model';
export interface ConditionalFormatDeleteRequestDTO extends RequestDTO {
    formatName?: string;
    moduleType?: string;
}