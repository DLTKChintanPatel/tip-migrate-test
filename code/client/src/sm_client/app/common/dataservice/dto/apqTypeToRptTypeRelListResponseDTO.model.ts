import { BaseDTO } from '../dto/baseDTO.model';
import { ApqTypeRptTypeRel } from '../domain/apqTypeRptTypeRel.model';
export interface ApqTypeToRptTypeRelListResponseDTO extends BaseDTO {
    apqTypeToApqProcessReportList?: ApqTypeRptTypeRel[];
}