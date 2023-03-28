import { RequestDTO } from '../dto/requestDTO.model';
export interface GCustomerPartRequestDTO extends RequestDTO {
    customerNumber?: string;
    partNumber?: string;
    businessUnit?: string;
}