import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface FindFormAltItemRequestDTO extends BaseRequestDTO {
    partNumber?: string
    preferredPart?: string
    supplier?: string
    supplierPartNumber?: string
    supplierPartRev?: string
    manufacturer?: string
    mfgPartNumber?: string
    mfgPartRev?: string
}