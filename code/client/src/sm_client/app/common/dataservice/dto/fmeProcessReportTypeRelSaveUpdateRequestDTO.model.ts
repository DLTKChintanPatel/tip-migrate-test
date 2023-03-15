import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { FmeTypeRptTypeRel } from '../domain/fmeTypeRptTypeRel.model';
export interface FmeProcessReportTypeRelSaveUpdateRequestDTO extends BaseRequestDTO {
    type?: string;
    fmeTypeReportTypeRelRecord?: FmeTypeRptTypeRel;
    fmeRptType?: string;
}