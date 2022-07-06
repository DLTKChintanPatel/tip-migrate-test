
import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface GtIndustrialSecClassRequestDTO extends BaseRequestDTO {
    industrialSecClass?: string;
    industrialSecClassDesc?: string;
    businessUnit?: string;
    status?: string;
    isNew?: boolean;
}