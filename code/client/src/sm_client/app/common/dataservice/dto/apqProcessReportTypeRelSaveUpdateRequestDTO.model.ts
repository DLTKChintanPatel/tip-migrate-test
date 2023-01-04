import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { ApqTypeRptTypeRel } from '../domain/apqTypeRptTypeRel.model';
export interface ApqProcessReportTypeRelSaveUpdateRequestDTO extends BaseRequestDTO {
    type?: string;
    apqTypeReportTypeRelRecord?: ApqTypeRptTypeRel;
    apqRptType?: string;
}