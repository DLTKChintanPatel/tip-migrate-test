import { BaseDTO } from '../dto/baseDTO.model';
import { GCustomerParts } from '../domain/gCustomerParts.model';
export interface GCustomerPartResponseDTO extends BaseDTO {
    gCustomerParts?: GCustomerParts;
}