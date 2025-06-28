import { BaseDTO } from '../dto/baseDTO.model';
import { FmeTypeRptTypeRel } from '../domain/fmeTypeRptTypeRel.model';
export interface FmeProcessReportTypeRelListResponseDTO extends BaseDTO {
    fmeTypeReportTypeRelList?: FmeTypeRptTypeRel[];
}