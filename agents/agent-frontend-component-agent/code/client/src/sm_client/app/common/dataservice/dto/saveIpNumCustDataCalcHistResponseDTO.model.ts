import { BaseDTO } from '../dto/baseDTO.model';
import { IpNumCustDataCalcHistDTO } from '../dto/ipNumCustDataCalcHistDTO.model';
export interface SaveIpNumCustDataCalcHistResponseDTO extends BaseDTO {
    ipNumCustDataCalcHist?: IpNumCustDataCalcHistDTO;
}