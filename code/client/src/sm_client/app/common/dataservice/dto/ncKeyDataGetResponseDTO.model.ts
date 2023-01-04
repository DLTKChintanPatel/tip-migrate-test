import { BaseDTO } from '../dto/baseDTO.model';
import { NcKeyDataDTO } from '../dto/ncKeyDataDTO.model';
export interface NcKeyDataGetResponseDTO extends BaseDTO {
    keyData?: NcKeyDataDTO[];
}