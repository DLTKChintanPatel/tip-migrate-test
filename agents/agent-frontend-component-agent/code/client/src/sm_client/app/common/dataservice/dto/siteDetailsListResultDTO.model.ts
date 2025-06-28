import { BaseDTO } from '../dto/baseDTO.model';
import { SiteDetailsResultDTO } from '../dto/siteDetailsResultDTO.model';
export interface SiteDetailsListResultDTO extends BaseDTO {
    addressDtoList?: SiteDetailsResultDTO[];
}