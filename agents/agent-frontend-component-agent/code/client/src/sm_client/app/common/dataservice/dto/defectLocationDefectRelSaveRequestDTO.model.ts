import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GDefectLocRel } from '../domain/gDefectLocRel.model';
export interface DefectLocationDefectRelSaveRequestDTO extends BaseRequestDTO {
    gDefectLocationDefectRel?: GDefectLocRel[];
    defectLocation?: string;
    oldRecordKey?: number;
}