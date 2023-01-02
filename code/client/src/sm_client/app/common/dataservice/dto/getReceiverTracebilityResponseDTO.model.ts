import { BaseDTO } from '../dto/baseDTO.model';
import { ReceiverTracebilityDTO } from '../dto/receiverTracebilityDTO.model';
export interface GetReceiverTracebilityResponseDTO extends BaseDTO {
    receiverTraceabilityList?: ReceiverTracebilityDTO[];
}