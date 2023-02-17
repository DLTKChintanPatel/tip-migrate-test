import { BaseDTO } from '../dto/baseDTO.model';
import { ChTypeRptTypeRel } from '../domain/chTypeRptTypeRel.model';
export interface ChTypeToProcessReportTypeListResponseDTO extends BaseDTO {
    chTypeRptTypeRelList?: ChTypeRptTypeRel[];
}