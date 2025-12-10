import { RequestDTO } from '../dto/requestDTO.model';
import { SerialDTO } from '../dto/SerialDTO.model';
export interface IpModifyKeyDataRequestDTO extends RequestDTO {
    serialNums?: SerialDTO[];
}