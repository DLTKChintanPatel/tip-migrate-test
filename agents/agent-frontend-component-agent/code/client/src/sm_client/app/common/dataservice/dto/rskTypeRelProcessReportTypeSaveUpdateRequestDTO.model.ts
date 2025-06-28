import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { RskTypeRptTypeRel } from '../domain/rskTypeRptTypeRel.model';
export interface RskTypeRelProcessReportTypeSaveUpdateRequestDTO extends BaseRequestDTO {
    rskTypeRptTypeRel?: RskTypeRptTypeRel;
}