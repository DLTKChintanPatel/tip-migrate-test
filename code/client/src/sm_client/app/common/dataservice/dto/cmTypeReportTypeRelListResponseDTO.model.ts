import { BaseDTO } from '../dto/baseDTO.model';
import { CmTypeRptTypeRel } from '../domain/cmTypeRptTypeRel.model';
export interface CmTypeReportTypeRelListResponseDTO extends BaseDTO {
    cmTypeReportTypeRelList?: CmTypeRptTypeRel[];
}