import { BaseDTO } from '../dto/baseDTO.model';
import { SpcSession } from '../domain/spcSession.model';
export interface SpcSessionUpdateResponseDTO extends BaseDTO {
    spcSession?: SpcSession;
}