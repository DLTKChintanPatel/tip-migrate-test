import { BaseDTO } from '../dto/baseDTO.model';
import { RiPoLineItem } from '../domain/riPoLineItem.model';
export interface PurchasingDetailUpdateResponseDTO extends BaseDTO {
    riPoLineItem?: RiPoLineItem;
}