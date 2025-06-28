import { BaseDTO } from '../dto/baseDTO.model';
import { CmTypeRptTypeRel } from '../domain/cmTypeRptTypeRel.model';
export interface CmTypeToRptTypeRelListResponseDTO extends BaseDTO {
    cmTypeToCmProcessReportList?: CmTypeRptTypeRel[];
}