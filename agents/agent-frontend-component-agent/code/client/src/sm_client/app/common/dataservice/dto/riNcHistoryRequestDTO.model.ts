import { RequestDTO } from '../dto/requestDTO.model';
export interface RiNcHistoryRequestDTO extends RequestDTO {
    businessUnit?: string;
    partNumber?: string;
    showLimitedRecord?: boolean;
}