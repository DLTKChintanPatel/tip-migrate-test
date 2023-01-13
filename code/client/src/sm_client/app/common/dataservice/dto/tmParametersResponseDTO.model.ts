import { BaseDTO } from '../dto/baseDTO.model';
import { TmSetup } from '../domain/tmSetup.model';
export interface TmParametersResponseDTO extends BaseDTO {
    setup?: TmSetup;
}