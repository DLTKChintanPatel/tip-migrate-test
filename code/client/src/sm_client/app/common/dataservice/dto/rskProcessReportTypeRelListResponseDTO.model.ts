import { BaseDTO } from '../dto/baseDTO.model';
import { RskTypeRptTypeRel } from '../domain/rskTypeRptTypeRel.model';
export interface RskProcessReportTypeRelListResponseDTO extends BaseDTO {
    rskTypeReportTypeRelList?: RskTypeRptTypeRel[];
}