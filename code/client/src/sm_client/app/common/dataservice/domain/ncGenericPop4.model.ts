import { NcGenericPop1 } from './ncGenericPop1.model';

export interface NcGenericPop4DTO extends NcGenericPop1 {
    defectCode?: string;
    causeCode?: string;
    qualDateFailureForReport?: string;
}