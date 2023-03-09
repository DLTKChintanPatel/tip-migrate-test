import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { RiTransact } from '../domain/riTransact.model';
export interface RiTransactUpdateRequestDTO extends BaseRequestDTO {
    riTransactRecord?: RiTransact;
    isNew?: boolean;
}