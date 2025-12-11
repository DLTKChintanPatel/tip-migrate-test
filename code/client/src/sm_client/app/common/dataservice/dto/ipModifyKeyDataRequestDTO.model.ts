import { RequestDTO } from '../dto/requestDTO.model';
import { SerialDTO } from './serialDTO.model';
export interface IpModifyKeyDataRequestDTO extends RequestDTO {
    serialNums?: SerialDTO[];
}
