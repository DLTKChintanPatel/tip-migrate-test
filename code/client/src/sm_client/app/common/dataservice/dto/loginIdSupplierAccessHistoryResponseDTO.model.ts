import { BaseDTO } from '../dto/baseDTO.model';
import { LoginIdSupplierAccessHistoryDTO } from '../dto/loginIdSupplierAccessHistoryDTO.model';
export interface LoginIdSupplierAccessHistoryResponseDTO extends BaseDTO {
    loginIdSupplierAccessHistoryList?: LoginIdSupplierAccessHistoryDTO[];
}