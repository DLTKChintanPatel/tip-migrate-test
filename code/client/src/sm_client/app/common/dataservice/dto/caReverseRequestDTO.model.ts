import { CaBaseDTO } from '../dto/caBaseDTO.model';
export interface CaReverseRequestDTO extends CaBaseDTO {
    newCaStatus?: string;
    comments?: string;
}