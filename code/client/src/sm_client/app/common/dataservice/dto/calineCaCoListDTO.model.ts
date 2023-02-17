import { CaBaseDTO } from '../dto/caBaseDTO.model';
import { CalineCaCo } from '../domain/calineCaCo.model';
export interface CalineCaCoListDTO extends CaBaseDTO {
    calineCaCoList?: CalineCaCo[];
}