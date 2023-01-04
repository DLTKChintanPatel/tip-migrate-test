
export interface NcKeyDataUpdateDTO {
    ipTransact?: boolean;
    riTransact?: boolean;
    ncsn?: number;
    oldSerialNum?: string;
    newSerialNum?: string;
    heatCode?: string;
    dateCode?: string;
    lotCode?: string;
    traceCode?: string;
}