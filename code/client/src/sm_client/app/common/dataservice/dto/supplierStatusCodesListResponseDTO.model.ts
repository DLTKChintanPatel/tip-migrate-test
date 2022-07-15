import {BaseDTO} from "./baseDTO.model";
import {SrValidStatus} from "../domain/srValidStatus.model";

export interface SupplierStatusCodesListResponseDTO extends BaseDTO {
    supplierStatusCodes?: SrValidStatus[];
}