import { BaseInterface } from "./baseInterface.model";


export interface SfeWorkOrderPriority extends BaseInterface {
     sfeWorkOrderPriorityPk?: number;
      priority?: string;
      prioritySequence?: number;
      RStatus?: string;
      businessUnit?: string;
}