import { BaseDTO } from '../dto/baseDTO.model';
import { CaTypeStdLnRelDTO } from '../dto/caTypeStdLnRelDTO.model';
export interface CaTypeStdLnRelListResponseDTO extends BaseDTO {
    caTypeStdLnRelList?: CaTypeStdLnRelDTO[];
}