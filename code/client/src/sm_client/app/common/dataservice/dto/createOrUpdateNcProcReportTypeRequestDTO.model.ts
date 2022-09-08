import { NcTypeRptTypeRel } from '../domain/ncTypeRptTypeRel.model';
export interface CreateOrUpdateNcProcReportTypeRequestDTO {
    ncTypeToNcProcessTypeList?: NcTypeRptTypeRel[];
    businessUnit?: string;
}