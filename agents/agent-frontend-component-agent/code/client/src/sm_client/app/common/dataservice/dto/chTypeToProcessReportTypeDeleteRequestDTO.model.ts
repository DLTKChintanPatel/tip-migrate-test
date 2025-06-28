import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { ChTypeRptTypeRel } from '../domain/chTypeRptTypeRel.model';
export interface ChTypeToProcessReportTypeDeleteRequestDTO extends BaseRequestDTO {
    chTypeRptTypeRel?: ChTypeRptTypeRel;
}