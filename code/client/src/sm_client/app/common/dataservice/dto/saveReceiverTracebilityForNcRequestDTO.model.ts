import { ReceiverTracebilityDTO } from '../dto/receiverTracebilityDTO.model';
import { Nonconform } from '../domain/nonconform.model';
import { NcMultipleReceivers } from '../domain/ncMultipleReceivers.model';
export interface SaveReceiverTracebilityForNcRequestDTO {
    isAutoAllocate?: boolean;
    receiverTraceabilityList?: ReceiverTracebilityDTO[];
    ncsn?: number;
    modLinkFrom?: string;
    businessUnit?: string;
    ncRecord?: Nonconform;
    ncMultipleReceiverList?: NcMultipleReceivers[];
    selectedNcLetterLines?: string[];
    newAssociatedReceiverLotQty?: number;
}