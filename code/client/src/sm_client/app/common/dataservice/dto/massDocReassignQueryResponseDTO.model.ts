import { BaseDTO } from "./baseDTO.model";
import { MassDocReassignQueryRespObj } from "../domain/massDocReassignQueryRespObj.model";

export interface MassDocReassignQueryResponseDTO extends BaseDTO {
    docList?: (MassDocReassignQueryRespObj)[];
}