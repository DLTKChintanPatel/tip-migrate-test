import { BaseDTO } from '../dto/baseDTO.model';
import { LocCodeBinRelDTO } from '../dto/locCodeBinRelDTO.model';
export interface LocCodeBinRelResponseDTO extends BaseDTO {
    locToBinLocRel?: LocCodeBinRelDTO[];
}