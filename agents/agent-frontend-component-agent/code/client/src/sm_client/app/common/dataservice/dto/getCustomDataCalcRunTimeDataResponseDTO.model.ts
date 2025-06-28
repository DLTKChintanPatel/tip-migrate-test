import { BaseDTO } from '../dto/baseDTO.model';
import { IpNumCustDataCalcHistDTO } from '../dto/ipNumCustDataCalcHistDTO.model';
import { RiNumCustDataCalcHistDTO } from '../dto/riNumCustDataCalcHistDTO.model';
export interface GetCustomDataCalcRunTimeDataResponseDTO extends BaseDTO {
    customData?: IpNumCustDataCalcHistDTO;
    riCustomData?: RiNumCustDataCalcHistDTO;
}