import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ValidateGVendorsRequestDTO extends BaseRequestDTO {
    supplierNumList?: string[];
}