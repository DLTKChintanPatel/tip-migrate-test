import { BaseDTO } from '../dto/baseDTO.model';
export interface ExportTypeListResponseDTO extends BaseDTO {
    amTypeList?: string[];
    apqTypeList?: string[];
    caTypeList?: string[];
    chTypeList?: string[];
    dmTypeList?: string[];
    gtTypeList?: string[];
    ipTypeList?: string[];
    ncTypeList?: string[];
    rskTypeList?: string[];
    srCategoryList?: string[];
    fmeTypeList?: string[];
}