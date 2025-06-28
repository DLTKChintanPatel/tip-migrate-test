import { BaseDTO } from '../dto/baseDTO.model';
import { ApqTypeRptTypeRel } from '../domain/apqTypeRptTypeRel.model';
export interface ApqProcessReportTypeRelListResponseDTO extends BaseDTO {
    apqTypeReportTypeRelList?: ApqTypeRptTypeRel[];
}