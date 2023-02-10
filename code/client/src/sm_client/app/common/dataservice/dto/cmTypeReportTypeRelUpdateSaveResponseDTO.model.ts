import { BaseDTO } from '../dto/baseDTO.model';
import { CmTypeRptTypeRel } from '../domain/cmTypeRptTypeRel.model';
export interface CmTypeReportTypeRelUpdateSaveResponseDTO extends BaseDTO {
    cmTypeReportTypeRelRecord?: CmTypeRptTypeRel;
}