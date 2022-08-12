import { BaseDTO } from '../dto/baseDTO.model';
import { NcMutipleReceiversResponseDTO } from '../dto/ncMutipleReceiversResponseDTO.model';
import { Nonconform } from '../domain/nonconform.model';
export interface GetNcMultipleReceiverResponseDTO extends BaseDTO {
    ncMutipleReceiversList?: NcMutipleReceiversResponseDTO[];
    ncRecord?: Nonconform;
}