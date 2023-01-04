import {BaseDTO} from "./baseDTO.model";

export interface GtIndustrialSecClassResponseDTO extends BaseDTO {
    industrialSecClass?: string;
    industrialSecClassDesc?: string;
    businessUnit?: string;
    status?: string;
    revisedBy?: string;
    dateRevised?: Date;
}