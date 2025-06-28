import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { FmeAppr } from '../domain/fmeAppr.model';
export interface FmeApprovalsCreateOrUpdateRequestDTO extends BaseRequestDTO {
    fmeAppr?: FmeAppr;
    reassignTo?: string;
}