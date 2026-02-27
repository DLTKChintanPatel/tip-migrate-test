import { BaseDTO } from '../dto/baseDTO.model';
import { GVendor } from '../domain/gVendor.model';
export interface SmCreateOrUpdateResponseDTO extends BaseDTO {
    isSuccess?: boolean;
    smRecord?: GVendor;
    defualtSiteCreated?: boolean;
    validationFailed?: boolean;
    createdSiteCode?: string;
}