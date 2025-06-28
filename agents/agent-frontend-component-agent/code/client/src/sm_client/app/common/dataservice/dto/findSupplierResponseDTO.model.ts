import { BaseDTO } from "./baseDTO.model";
import { FindSupplierRecordDataDTO } from "./findSupplierRecordDataDTO.model";

export interface FindSupplierResponseDTO extends BaseDTO {
    gVendorDataList?: (FindSupplierRecordDataDTO)[];
}