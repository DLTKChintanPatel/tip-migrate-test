import { NcMultipleReceivers } from '../domain/ncMultipleReceivers.model';
import { Nonconform } from '../domain/nonconform.model';
export interface SaveMultipleReceiverForNcRequestDTO {
    ncMultipleReceiverList?: NcMultipleReceivers[];
    ncsn?: number;
    businessUnit?: string;
    ncRecord?: Nonconform;
}