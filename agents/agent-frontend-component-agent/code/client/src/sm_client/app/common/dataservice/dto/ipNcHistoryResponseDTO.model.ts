import { BaseDTO } from '../dto/baseDTO.model';
import { IpRecord } from '../domain/ipRecord.model';
import { Nonconform } from '../domain/nonconform.model';
export interface IpNcHistoryResponseDTO extends BaseDTO {
    ipRecords?: IpRecord[];
    nonconform?: Nonconform[];
}