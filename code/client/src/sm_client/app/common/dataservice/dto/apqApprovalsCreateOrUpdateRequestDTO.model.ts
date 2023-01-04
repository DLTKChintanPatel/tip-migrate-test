import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { ApqAppr } from '../domain/apqAppr.model';
export interface ApqApprovalsCreateOrUpdateRequestDTO extends BaseRequestDTO {
    apqAppr?: ApqAppr;
    reassignTo?: string;
}