import { BaseDTO } from '../dto/baseDTO.model';
import { CmTypeHist } from '../domain/cmTypeHist.model';
export interface CmTypeHistListResponseDTO extends BaseDTO {
    cmTypeHistList?: CmTypeHist[];
}