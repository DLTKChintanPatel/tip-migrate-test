import { BaseDTO } from '../dto/baseDTO.model';
export interface SerialDTO extends BaseDTO {
    serialNum?: string;
    mrpStatus?: string;
    dateTransact?: string;
    ipTransactSn?: number;
    childNcsn?: number;
    childNcsnStatus?: string;
    childNcNumber?: string;
    ipTransactPk?: number;
    ipsn?: number;
    partNumber?: string;
    rstatus?: string;
    whoResp?: string;
    businessUnit?: string;
    uidConfirmed?: string;
    dateConfirmed?: string;
    whoConfirmed?: string;
    storedUid?: string;
    rawUid?: string;
    concatenatedUid?: string;
    quantity?: number;
    heatCode?: string;
    dateCode?: string;
    lotCode?: string;
    configCreated?: string;
}