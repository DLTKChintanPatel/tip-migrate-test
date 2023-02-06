import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { ChTypeRptTypeRel } from '../domain/chTypeRptTypeRel.model';
export interface ChTypeToProcessReportTypeSaveUpdateRequestDTO extends BaseRequestDTO {
    chTypeRptTypeRel?: ChTypeRptTypeRel;
}