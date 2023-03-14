import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface FmeProcessReportTypeRelListRequestDTO extends BaseRequestDTO {
    fmeRptType?: string;
}