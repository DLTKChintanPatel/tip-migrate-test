import { BaseInterface } from "./baseInterface.model";


export interface RiPriority extends BaseInterface {
     riPriorityPk?: number;
     partNumber?: string;
     poNumber?: string;
     lineNumber?: number;
     dateAdded?: Date;
     addedBy?: string;
     clearDate?: Date;
     editDate?: Date;
     editBy?: string;
     inspPriority?: string;
     businessUnit?: string;
     riPrioritySn?: number;
     project?: string;

}
