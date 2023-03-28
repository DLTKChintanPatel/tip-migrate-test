import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { SnTransCurr } from '../domain/snTransCurr.model';
export interface TraceElementStatusUpdateDeleteRequestDTO extends BaseRequestDTO {
    snTransCurr?: SnTransCurr;
    isDeleting?: boolean;
    isUpdating?: boolean;
}