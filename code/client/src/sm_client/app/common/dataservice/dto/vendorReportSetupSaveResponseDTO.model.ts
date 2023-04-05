import { BaseDTO } from '../dto/baseDTO.model';
import { GVendorReportSetup } from '../domain/gVendorReportSetup.model';
export interface VendorReportSetupSaveResponseDTO extends BaseDTO {
    isSuccess?: boolean;
    smRecord?: GVendorReportSetup;
}