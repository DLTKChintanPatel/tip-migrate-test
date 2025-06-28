import { RequestDTO } from '../dto/requestDTO.model';
import { RiTransact } from '../domain/riTransact.model';
export interface RITransactSplitRequestDTO extends RequestDTO {
    risn?: number;
    businessUnit?: string;
    sourceTransact?: RiTransact;
    splitAmount?: number;
}