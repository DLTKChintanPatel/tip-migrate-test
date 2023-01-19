import { BaseDTO } from '../dto/baseDTO.model';
import { GMotd } from '../domain/gMotd.model';
export interface MotdQueryResponseDTO extends BaseDTO {
    motdList?: GMotd[];
}