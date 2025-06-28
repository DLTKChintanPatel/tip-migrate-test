import { StgBase } from '../domain/stgBase.model';
export interface StgNcSerial extends StgBase {
    detailSnId?: number;
    detailId?: number;
    serialNumber?: string;
    heatCode?: string;
    dateCode?: string;
    lotCode?: string;
    traceCode?: string;
    modLinkTransactSn?: number;
    quantity?: number;
}