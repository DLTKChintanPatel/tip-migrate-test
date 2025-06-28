import { BaseDTO } from './baseDTO.model';
import { FindFormCustomerResponseDTO } from './FindFormCustomerResponseDTO.model';

export interface FindFormCustomerListResponseDTO extends BaseDTO {
    customerList?: FindFormCustomerResponseDTO[];
}