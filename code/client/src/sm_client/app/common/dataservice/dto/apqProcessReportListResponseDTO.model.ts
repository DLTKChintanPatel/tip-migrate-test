import { BaseDTO } from '../dto/baseDTO.model';
import { ApqProcessReport } from '../domain/apqProcessReport.model';
export interface ApqProcessReportListResponseDTO extends BaseDTO {
    apqProcessReportList?: ApqProcessReport[];
}