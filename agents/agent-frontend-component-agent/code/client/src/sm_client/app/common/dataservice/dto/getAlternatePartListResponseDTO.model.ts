import { BaseDTO } from '../dto/baseDTO.model';
import { GAltItem } from '../domain/gAltItem.model';
export interface GetAlternatePartListResponseDTO extends BaseDTO {
    gAltnatePartList?: GAltItem[];
}