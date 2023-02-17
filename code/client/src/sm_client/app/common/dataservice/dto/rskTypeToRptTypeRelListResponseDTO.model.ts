import { BaseDTO } from '../dto/baseDTO.model';
import { RskTypeRptTypeRel } from '../domain/rskTypeRptTypeRel.model';
export interface RskTypeToRptTypeRelListResponseDTO extends BaseDTO {
    rskTypeToRskProcessReportList?: RskTypeRptTypeRel[];
}