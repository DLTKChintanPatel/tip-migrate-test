import { TmJobCode } from '../domain/tmJobCode.model';
import { BaseDTO } from "./baseDTO.model";

export interface JobTypeUpdateResponseDTO extends BaseDTO {
    jobTypeRecord?: TmJobCode;
}