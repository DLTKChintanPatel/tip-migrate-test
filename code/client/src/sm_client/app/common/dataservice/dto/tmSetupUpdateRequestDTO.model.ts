import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { TmSetup } from '../domain/tmSetup.model';
export interface TmSetupUpdateRequestDTO extends BaseRequestDTO {
    tmSetupRecord?: TmSetup;
}