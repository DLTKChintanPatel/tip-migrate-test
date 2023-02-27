import { BaseDTO } from '../dto/baseDTO.model';
import { RiTransactDTO } from '../dto/riTransactDTO.model';
export interface RiTransactUpdateResponseDTO extends BaseDTO {
    riTransactRecord?: RiTransactDTO;
}