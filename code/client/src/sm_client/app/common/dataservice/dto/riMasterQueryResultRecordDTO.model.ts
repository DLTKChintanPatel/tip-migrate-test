import { RiMaster } from '../domain/riMaster.model';
export interface RiMasterQueryResultRecordDTO extends RiMaster {
    partCriticalityCode?: string;
    planCode?: string;
    currLevel?: string;
    prevLevel?: string;
    changeDirection?: string;
    changeId?: string;
    changeDateSample?: string;
    changeSource?: string;
    changeReason?: string;
    currLvlRev?: number;
    useAsSamp?: string;
    discontinue?: string;
    changeEvent?: string;
    skipLotHistRevision?: number;
}