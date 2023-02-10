import { BaseDTO } from '../dto/baseDTO.model';
import { GCustomer } from '../domain/gCustomer.model';
export interface CustomerMasterSaveGeneralResponseDTO extends BaseDTO {
    gCustomer?: GCustomer;
}