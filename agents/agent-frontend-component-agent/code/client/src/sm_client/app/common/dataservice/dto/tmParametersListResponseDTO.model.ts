import { BaseDTO } from '../dto/baseDTO.model';
import { TmSetup } from '../domain/tmSetup.model';
export interface TmParametersListResponseDTO extends BaseDTO {
    setupList?: TmSetup[];
}