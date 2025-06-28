import { BaseDTO } from './baseDTO.model';
import { TmWorkShift } from '../domain/tmWorkShift.model';

export interface SupervisorAuthenticateResponseDTO extends BaseDTO {
    loginId?: string;
}