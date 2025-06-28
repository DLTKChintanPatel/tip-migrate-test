import { BaseDTO } from '../dto/baseDTO.model';
import { GLotTransactions } from '../domain/gLotTransactions.model';
export interface TcmHostInventoryListResponseDTO extends BaseDTO {
    tcmHostInventoryList?: GLotTransactions[];
}