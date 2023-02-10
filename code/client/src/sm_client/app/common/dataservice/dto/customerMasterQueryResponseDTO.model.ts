import { BaseDTO } from '../dto/baseDTO.model';
import { GCustomer } from '../domain/gCustomer.model';
export interface CustomerMasterQueryResponseDTO extends BaseDTO {
    customerMasterQueryList?: GCustomer[];
}