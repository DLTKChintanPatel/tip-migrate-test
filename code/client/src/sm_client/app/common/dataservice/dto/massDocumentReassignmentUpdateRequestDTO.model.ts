import { BaseRequestDTO } from "./baseRequestDTO.model";
import { MassDocReassignQueryRespObj } from "../domain/massDocReassignQueryRespObj.model";

export interface MassDocumentReassignmentUpdateRequestDTO extends BaseRequestDTO {
    newAssignedTo?: string;
    newAuthor?: string;
    newSupervisor?: string;
    docList?: (MassDocReassignQueryRespObj)[];
}