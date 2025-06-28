import { BaseDTO } from '../dto/baseDTO.model';
import { SnCustDataCalcHistDTO } from '../dto/snCustDataCalcHistDTO.model';
export interface GetCustomDataCalcRunTimeDataForSnResponseDTO extends BaseDTO {
    customData?: SnCustDataCalcHistDTO;
}