import { BaseDTO } from '../dto/baseDTO.model';
import { FmeTypeRptTypeRel } from '../domain/fmeTypeRptTypeRel.model';
export interface FmeTypeToRptTypeRelListResponseDTO extends BaseDTO {
    fmeTypeToFmeProcessReportList?: FmeTypeRptTypeRel[];
}