import { BaseDTO } from '../dto/baseDTO.model';
import { CaTypeRptTypeRel } from '../domain/caTypeRptTypeRel.model';
import { CaProcessReport } from '../domain/caProcessReport.model';
export interface CaReportTypeRelResponseDTO extends BaseDTO {
    caTypeReportTypeRelList?: CaTypeRptTypeRel[];
    caTypeReportTypeRelRecord?: CaTypeRptTypeRel;
    caReportTypeList?: CaProcessReport[];
}