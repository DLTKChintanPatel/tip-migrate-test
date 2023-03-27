import { BaseInterface } from '../domain/baseInterface.model';
import { SnTransCurr } from '../domain/snTransCurr.model';
export interface TraceElementQueryResponseObj extends SnTransCurr, BaseInterface{
    itemType?: string;
    woProject?: string;
    woRoutingTempUsed?: string;
    woRoutingTempRev?: number;
    woPlanner?: string;
    woDateReleased?: string;
    woDateCompSched?: string;
    woStatus?: string;
    woPriority?: string;
}