import { BaseDTO } from '../dto/baseDTO.model';
import { IpRecord } from '../domain/ipRecord.model';
export interface IpRecordListResponseDTO extends BaseDTO {
    ipRecordList?: IpRecord[];
}