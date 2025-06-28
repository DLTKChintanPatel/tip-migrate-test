import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { RiNumCustDataCalcHistDTO } from '../dto/riNumCustDataCalcHistDTO.model';
export interface SaveRiNumCustomDataCalcHistRequestDTO extends BaseRequestDTO {
    riNumCustDataCalcHist?: RiNumCustDataCalcHistDTO;
}