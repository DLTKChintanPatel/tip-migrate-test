import { BaseDTO } from '../dto/baseDTO.model';
import { LoginIdSupplierAccessDTO } from '../dto/loginIdSupplierAccessDTO.model';
export interface LoginIdSupplierAccessResponseDTO extends BaseDTO {
    loginIdSupplierAccessList?: LoginIdSupplierAccessDTO[];
}