import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { NcKeyDataUpdateDTO } from '../dto/ncKeyDataUpdateDTO.model';
export interface NcKeyDataUpdateListRequestDTO extends BaseRequestDTO {
    updates?: NcKeyDataUpdateDTO[];
}