import { StgMasterBase } from '../domain/stgMasterBase.model';
export interface StgSerialNum extends StgMasterBase {
    serialNumId?: number;
    receiverNum?: string;
    serialNumber?: string;
    dateCode?: string;
    quantity?: number;
    lotCode?: string;
    heatCode?: string;
    systemLot?: string;
    manufacturer?: string;
    shelfLifeExpire?: Date;
    action?: string;
    hostOrderNumber?: string;
    traceCode?: string;
    hostSerialLotSubKey?: number;
    custom1?: string;
    custom2?: string;
    custom3?: string;
}