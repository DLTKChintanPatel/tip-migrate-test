import { BaseDTO } from '../dto/baseDTO.model';
import { SnCustDataCalcHistDTO } from '../dto/snCustDataCalcHistDTO.model';
export interface SaveCustomDataCalcRunTimeForSnResponseDTO extends BaseDTO {
    snCustDataCalc?: SnCustDataCalcHistDTO;
}