import { IpRecord } from '../domain/ipRecord.model';
import { BaseDTO } from '../dto/baseDTO.model';
export interface IpRecordResponseDTO extends BaseDTO {
    ipRecord?: IpRecord;
}