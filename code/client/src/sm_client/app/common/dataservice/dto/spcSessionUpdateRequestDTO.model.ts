import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { SpcSession } from '../domain/spcSession.model';
export interface SpcSessionUpdateRequestDTO extends BaseRequestDTO {
    spcSession?: SpcSession;
    isNew?: boolean;
}