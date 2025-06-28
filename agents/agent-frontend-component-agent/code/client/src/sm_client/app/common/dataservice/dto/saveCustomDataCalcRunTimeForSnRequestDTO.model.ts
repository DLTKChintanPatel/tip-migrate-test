import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { SnCustDataCalcHistDTO } from '../dto/snCustDataCalcHistDTO.model';
export interface SaveCustomDataCalcRunTimeForSnRequestDTO extends BaseRequestDTO {
    snCustDataCalc?: SnCustDataCalcHistDTO;
}