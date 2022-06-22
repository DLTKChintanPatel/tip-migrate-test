import { BaseDTO } from './baseDTO.model';
import { GtToolClass } from '../domain/gtToolClass.model';

export interface GtToolClassResponseListDTO extends BaseDTO {
    gtToolClassList?: GtToolClass[];
}