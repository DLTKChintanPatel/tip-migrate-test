import { CaBaseDTO } from '../dto/caBaseDTO.model';
import { CalineCls } from '../domain/calineCls.model';
export interface CalineClsListDTO extends CaBaseDTO {
    calineClsList?: CalineCls[];
}