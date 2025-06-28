import { BaseDTO } from '../dto/baseDTO.model';
import { NcTypeExtDTO } from '../dto/ncTypeExtDTO.model';
import { NcTypeHistDTO } from '../dto/ncTypeHistDTO.model';
export interface NcTypeObjectResponseDTO extends BaseDTO {
    ncType?: NcTypeExtDTO;
    ncTypeHist?: NcTypeHistDTO;
}