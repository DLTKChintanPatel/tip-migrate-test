import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { SrReceiver } from '../domain/srReceiver.model';
export interface SrReceiverUpdateRequestDTO extends BaseRequestDTO {
    srReceiverRecord?: SrReceiver;
    isNew?: boolean;
}