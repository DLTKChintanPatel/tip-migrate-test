import { BaseDTO } from '../dto/baseDTO.model';
import { TcmInventoryMassUpdateRespObj } from '../dto/tcmInventoryMassUpdateRespObj.model';
export interface TCMInventoryMassUpdateResponseDTO extends BaseDTO {
    updatedInfo?: TcmInventoryMassUpdateRespObj[];
}