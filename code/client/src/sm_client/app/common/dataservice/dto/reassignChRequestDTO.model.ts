import { ChBaseDTO } from '../dto/chBaseDTO.model';
export interface ReassignChRequestDTO extends ChBaseDTO {
    reassignComntText?: string;
    newChWhoResp?: string;
    ccLoginId?: string;
}