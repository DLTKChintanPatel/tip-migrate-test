import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { CmAppr } from '../domain/cmAppr.model';
export interface CmApprovalsCreateOrUpdateRequestDTO extends BaseRequestDTO {
    cmAppr?: CmAppr;
    reassignTo?: string;
}