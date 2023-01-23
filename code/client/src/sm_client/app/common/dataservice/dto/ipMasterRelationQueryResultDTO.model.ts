import { BaseDTO } from '../dto/baseDTO.model';
import { IpMaster } from '../domain/ipMaster.model';
export interface IpMasterRelationQueryResultDTO extends BaseDTO {
    ipMasterList?: IpMaster[];
}