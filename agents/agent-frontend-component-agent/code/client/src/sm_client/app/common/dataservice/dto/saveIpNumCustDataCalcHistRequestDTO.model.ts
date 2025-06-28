import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { IpNumCustDataCalcHistDTO } from '../dto/ipNumCustDataCalcHistDTO.model';
export interface SaveIpNumCustDataCalcHistRequestDTO extends BaseRequestDTO {
    ipNumCustDataCalc?: IpNumCustDataCalcHistDTO;
}