import { SuccessDTO } from '../dto/successDTO.model';
import { GMotd } from '../domain/gMotd.model';
export interface SaveMotdDTO extends SuccessDTO {
    motd?: GMotd;
}