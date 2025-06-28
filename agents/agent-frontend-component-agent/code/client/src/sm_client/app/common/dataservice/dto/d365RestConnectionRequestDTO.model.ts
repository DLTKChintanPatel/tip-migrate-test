import { BaseDTO } from '../dto/baseDTO.model';
export interface D365RestConnectionRequestDTO extends BaseDTO {
    webServiceUrl?: string;
    erpProperties?: string;
}