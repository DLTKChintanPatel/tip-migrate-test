import { BaseDTO } from '../dto/baseDTO.model';
import { LoginIdSupplierAccessBusinessUnitDTO } from './loginIdSupplierAccessBusinessUnitDTO.model';
export interface LoginIdSupplierAccessAllBusinessUnitsResponseDTO extends BaseDTO {
    loginIdSupplierAccessBusinessUnitList: LoginIdSupplierAccessBusinessUnitDTO[];
}