import { BaseInterface } from '../domain/baseInterface.model';
import { SnTransHist } from '../domain/snTransHist.model';
export interface TraceElemTransactionsQueryResponseObj extends SnTransHist, BaseInterface {
    project?: string;
    tempCodeUsed?: string;
    tempCodeRev?: number;
    planner?: string;
    jobDate?: string;
    schCompleteDate?: string;
    itemType?: string;
    genNcnumber?: string;
    priority?: string;
    workOrderStatus?: string;
    groupNumber?: string;
    operationStepSn?: number;
}