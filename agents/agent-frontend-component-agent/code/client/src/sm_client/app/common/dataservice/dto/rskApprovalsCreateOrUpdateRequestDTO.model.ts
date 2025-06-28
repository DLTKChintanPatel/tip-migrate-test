import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { RskAppr } from '../domain/rskAppr.model';
export interface RskApprovalsCreateOrUpdateRequestDTO extends BaseRequestDTO {
    rskAppr?: RskAppr;
    reassignTo?: string;
}