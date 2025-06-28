import { BaseDTO } from '../dto/baseDTO.model';
import { GtCalRecord } from '../domain/gtCalRecord.model';
export interface GetCalRecordResponseDTO extends BaseDTO {
    gtCalRecord?: GtCalRecord;
}