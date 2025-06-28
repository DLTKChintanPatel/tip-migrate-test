import { RequestDTO } from '../dto/requestDTO.model';
export interface ConditionalFormatListRequestDTO extends RequestDTO {
    moduleType?: string;
}