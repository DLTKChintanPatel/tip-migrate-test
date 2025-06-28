import { BaseDTO } from '../dto/baseDTO.model';
import { DmProcessReport } from '../domain/dmProcessReport.model';
export interface DmProcessReportResponseDTO extends BaseDTO {
    dmProcessReport?: DmProcessReport;
    dmProcessReportList?: DmProcessReport[];
}