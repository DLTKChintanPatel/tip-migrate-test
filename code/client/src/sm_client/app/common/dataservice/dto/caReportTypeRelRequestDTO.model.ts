import { CaTypeRptTypeRel } from '../domain/caTypeRptTypeRel.model';
export interface CaReportTypeRelRequestDTO {
    businessUnit?: string;
    type?: string;
    caTypeReportTypeRelRecord?: CaTypeRptTypeRel;
    isNew?: boolean;
    caRptType?: string;
}