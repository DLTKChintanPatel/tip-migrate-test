import { BaseDTO } from './baseDTO.model';
import { GtToolClass } from '../domain/gtToolClass.model';
import { GtToolClassResponseDTO } from './gtToolClassResponseDTO.model';

export interface GtToolClassResponseListDTO extends BaseDTO {
    gtToolClassList?: GtToolClass[] | GtToolClassResponseDTO[];
}