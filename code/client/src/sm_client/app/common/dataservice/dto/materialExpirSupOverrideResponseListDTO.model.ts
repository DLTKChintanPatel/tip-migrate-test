import { BaseDTO } from '../dto/baseDTO.model';
import { MaterialExpirSupOverride } from '../domain/materialExpirSupOverride.model';
export interface MaterialExpirSupOverrideResponseListDTO extends BaseDTO {
    materialExpirSupOverrideList?: MaterialExpirSupOverride[];
}