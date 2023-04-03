import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface SrQICRanksPreviewRequestDTO extends BaseRequestDTO {
    businessUnit?: string;
    supplierNumber?: string;
    siteCode?: string;
    srCategory?: string;
}