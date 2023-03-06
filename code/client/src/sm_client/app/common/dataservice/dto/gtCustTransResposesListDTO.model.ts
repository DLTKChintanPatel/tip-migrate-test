import { BaseDTO } from '../dto/baseDTO.model';
import { GtCustTransResDTO } from '../domain/gtCustTransResDTO.model';
export interface GtCustTransResposesListDTO extends BaseDTO {
    gtCustTransResposesList?: GtCustTransResDTO[];
}