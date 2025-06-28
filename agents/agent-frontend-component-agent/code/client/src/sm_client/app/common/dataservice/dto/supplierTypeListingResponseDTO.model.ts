import {BaseDTO} from "./baseDTO.model";
import {SrVendorType} from "../domain/srVendorType.model";

export interface SupplierTypeListingResponseDTO extends BaseDTO {
    srVendorTypeList?: SrVendorType[];
}