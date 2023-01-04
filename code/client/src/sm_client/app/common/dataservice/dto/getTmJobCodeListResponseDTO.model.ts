import { TmJobCode } from '../domain/tmJobCode.model';
import { BaseDTO } from './baseDTO.model';


export interface GetTmJobCodeListResponseDTO extends BaseDTO {
    jobCodeList?: TmJobCode[];
}