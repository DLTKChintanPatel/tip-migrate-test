import { BaseDTO } from '../dto/baseDTO.model';
import { RiTransactDTO } from '../dto/riTransactDTO.model';
export interface RITransactListResponseDTO extends BaseDTO {
    transactList?: RiTransactDTO[];
}