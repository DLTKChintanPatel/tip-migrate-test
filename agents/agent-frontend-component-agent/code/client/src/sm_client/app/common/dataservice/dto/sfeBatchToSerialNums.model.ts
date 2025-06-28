import { BaseInterface } from "../domain/baseInterface.model";

export interface SfeBatchToSerialNums extends BaseInterface {
    sfeBatchToSerialNumsPk?: number
    sfeBatchRecordsPk?: number
    gSerialAssignPk?: number
    whoModified?: string;
    dateModified?: string;
    rStatus?: string;
}