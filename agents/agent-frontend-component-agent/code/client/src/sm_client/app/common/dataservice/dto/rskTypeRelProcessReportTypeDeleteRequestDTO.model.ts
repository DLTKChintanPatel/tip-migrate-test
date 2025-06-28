import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { RskTypeRptTypeRel } from '../domain/rskTypeRptTypeRel.model';
export interface RskTypeRelProcessReportTypeDeleteRequestDTO extends BaseRequestDTO {
    rskTypeRptTypeRel?: RskTypeRptTypeRel;
}