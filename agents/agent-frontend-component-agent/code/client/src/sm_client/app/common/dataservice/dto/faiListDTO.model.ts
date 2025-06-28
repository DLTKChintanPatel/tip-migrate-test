import { BaseDTO } from '../dto/baseDTO.model';
import { FaiDTO } from '../dto/faiDTO.model';
export interface FaiListDTO extends BaseDTO {
    faiList?: FaiDTO[];
}