import { Nonconform } from '../domain/nonconform.model';
import { NcMultipleReceivers } from '../domain/ncMultipleReceivers.model';
export interface GetReceiverTracebilityRequestDTO {
    businessUnit?: string;
    receiverNum?: string;
    isLotControlled?: boolean;
    isSerialized?: boolean;
    isLotAndSerialized?: boolean;
    ncsn?: number;
    modLinkFrom?: string;
    ncRecord?: Nonconform;
    ncMultipleReceiverList?: NcMultipleReceivers[];
    newAssociatedReceiverLotQty?: number;
}