import { BaseDTO } from '../dto/baseDTO.model';
import { GVendor } from '../domain/gVendor.model';
export interface ValidateGVendorsResponseDTO extends BaseDTO {
    suppliers?: GVendor[];
    isValid?: boolean;
}