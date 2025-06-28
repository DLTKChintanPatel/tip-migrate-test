import { BaseDTO } from '../dto/baseDTO.model';
import { RskTypeRptTypeRel } from '../domain/rskTypeRptTypeRel.model';
export interface RskTypeRelProcessReportTypeSaveUpdateResponseDTO extends BaseDTO {
    rskTypeProcessReportRelRecord?: RskTypeRptTypeRel;
}