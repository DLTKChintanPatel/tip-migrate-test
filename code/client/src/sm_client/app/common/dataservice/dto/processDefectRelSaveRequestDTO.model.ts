import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GProcessToDefectRel } from '../domain/gProcessToDefectRel.model';
export interface ProcessDefectRelSaveRequestDTO extends BaseRequestDTO {
    gProcessToDefectRel?: GProcessToDefectRel[];
    processCode?: string;
    oldRecordKey?: number;
}