import { BaseDTO } from '../dto/baseDTO.model';
import { FmeTypeRptTypeRel } from '../domain/fmeTypeRptTypeRel.model';
export interface FmeProcessReportTypeRelSaveUpdateResponseDTO extends BaseDTO {
    fmeTypeReportTypeRelRecord?: FmeTypeRptTypeRel;
}