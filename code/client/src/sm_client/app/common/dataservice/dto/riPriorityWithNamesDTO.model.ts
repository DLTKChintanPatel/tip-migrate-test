import { BaseInterface } from "../domain/baseInterface.model";

export interface RiPriorityWithNamesDTO extends BaseInterface {
    riPriorityPk?: number;
    partNumber?: string;
    poNumber?: string;
    lineNumber?: number;
    dateAdded?: string;
    addedBy?: string;
    addedByName?: string;
    clearDate?: string;
    editDate?: string;
    editBy?: string;
    editByName?: string;
    inspPriority?: string;
    businessUnit?: string;
    riPrioritySn?: number;
    project?: string;
}