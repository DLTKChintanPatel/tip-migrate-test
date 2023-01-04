import { BaseInterface } from "./baseInterface.model";

export interface MassDocReassignQueryRespObj extends BaseInterface {
    sequence?: number;
    assigned?: string;
    newAssigned?: string;
    author?: string;
    newAuthor?: string;
    revisedBy?: string;
    module?: string;
    revision?: number;
    businessUnit?: string;
}