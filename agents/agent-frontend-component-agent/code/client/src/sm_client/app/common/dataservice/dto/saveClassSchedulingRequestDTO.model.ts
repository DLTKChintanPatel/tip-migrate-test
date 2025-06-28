import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { TmClassScheduleDTO } from '../dto/tmClassScheduleDTO.model';
export interface SaveClassSchedulingRequestDTO extends BaseRequestDTO {
    tmClassScheduleDTO?: TmClassScheduleDTO;
    isNew?: boolean;
    isDeleting?: boolean;
    isClassUpdated?: boolean;
    isClassPurposeRevised?: string;
    isInstCommentsRevised?: string;
    userAcceptedWarnings?: boolean;
}