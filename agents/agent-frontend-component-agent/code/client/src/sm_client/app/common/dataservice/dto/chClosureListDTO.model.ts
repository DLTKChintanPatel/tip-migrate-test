import { ChBaseDTO } from '../dto/chBaseDTO.model';
import { ChClosure } from '../domain/chClosure.model';
export interface ChClosureListDTO extends ChBaseDTO {
    chClosures?: ChClosure[];
}