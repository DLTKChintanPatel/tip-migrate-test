import { ChBaseDTO } from '../dto/chBaseDTO.model';
import { ChCca } from '../domain/chCca.model';
export interface ChCcaListDTO extends ChBaseDTO {
    causeCorrectiveActions?: ChCca[];
}