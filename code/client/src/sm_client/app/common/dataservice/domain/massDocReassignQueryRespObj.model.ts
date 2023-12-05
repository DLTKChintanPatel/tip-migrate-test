import { BaseInterface } from "./baseInterface.model";

export interface MassDocReassignQueryRespObj extends BaseInterface {
    sequence?: number;
    assigned?: string;
    newAssigned?: string;
    author?: string;
    newAuthor?: string;
    loginId?: string;
    supervisor?: string;
    newSupervisor?: string;
    revisedBy?: string;
    module?: string;
    revision?: number;
    businessUnit?: string;
}