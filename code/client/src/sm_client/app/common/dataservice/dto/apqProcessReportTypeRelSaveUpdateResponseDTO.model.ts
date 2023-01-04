import { BaseDTO } from '../dto/baseDTO.model';
import { ApqTypeRptTypeRel } from '../domain/apqTypeRptTypeRel.model';
export interface ApqProcessReportTypeRelSaveUpdateResponseDTO extends BaseDTO {
    apqTypeReportTypeRelRecord?: ApqTypeRptTypeRel;
}