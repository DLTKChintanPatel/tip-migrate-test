import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GtProcessInitDTO } from '../dto/gtProcessInitDTO.model';
import { GtCalRecord } from '../domain/gtCalRecord.model';
import { gtToolCriteriaSaveDTO } from '../dto/gtToolCriteriaSaveDTO.model';
export interface SaveUpdateGtProcessRequestDTO extends BaseRequestDTO {
    false?: boolean;
    assetNumber?: string;
    processInit?: GtProcessInitDTO;
    gtCalRecord?: GtCalRecord;
    toolCriteria?: gtToolCriteriaSaveDTO[];
}