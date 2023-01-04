import { BaseDTO } from "./baseDTO.model";
import { RiRecord } from '../domain/riRecord.model';

export interface FindFormReceiverResponseDTO extends BaseDTO {
    receiverList?: (RiRecord)[];
}