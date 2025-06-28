import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { CmTypeRptTypeRel } from '../domain/cmTypeRptTypeRel.model';
export interface CmTypeReportTypeRelUpdateSaveRequestDTO extends BaseRequestDTO {
    cmTypeReportTypeRelRecord?: CmTypeRptTypeRel;
}