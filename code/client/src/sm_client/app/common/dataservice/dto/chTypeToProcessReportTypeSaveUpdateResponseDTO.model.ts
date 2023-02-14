import { BaseDTO } from '../dto/baseDTO.model';
import { ChTypeRptTypeRel } from '../domain/chTypeRptTypeRel.model';
export interface ChTypeToProcessReportTypeSaveUpdateResponseDTO extends BaseDTO {
    chTypeRptTypeRel?: ChTypeRptTypeRel;
}