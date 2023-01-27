import { BaseDTO } from '../dto/baseDTO.model';
import { LoginIdSupplierAccessDTO } from '../dto/loginIdSupplierAccessDTO.model';
export interface SaveOrUpdateLoginIdSupplierAccessResponseDTO extends BaseDTO {
    loginIdSupplierAccess?: LoginIdSupplierAccessDTO;
}