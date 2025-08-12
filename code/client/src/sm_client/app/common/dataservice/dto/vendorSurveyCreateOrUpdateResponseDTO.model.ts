import { BaseDTO } from '../dto/baseDTO.model';
import { GVendorSurvey } from '../domain/gVendorSurvey.model';
export interface VendorSurveyCreateOrUpdateResponseDTO extends BaseDTO {
    isSuccess?: boolean;
    smRecord?: GVendorSurvey;
    validationFailed?: boolean;
}