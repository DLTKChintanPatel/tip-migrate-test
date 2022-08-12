import { BaseDTO } from '../dto/baseDTO.model';
import { NcProcessReport } from '../domain/ncProcessReport.model';
export interface GetNcProcessReportListResponseDTO extends BaseDTO {
    processReportList?: NcProcessReport[];
}