import { BaseDTO } from '../dto/baseDTO.model';
import { SrReceiver } from '../domain/srReceiver.model';
export interface SrReceiverUpdateResponseDTO extends BaseDTO {
    srReceiverRecord?: SrReceiver;
}