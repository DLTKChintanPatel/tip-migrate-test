import { GtTypeHist } from "./gtTypeHist.model";



export interface GtTypeExtHist {
     gtTypeHistPk?: number;
     businessUnit?: string;
     gtype?: string;
     notiTempltWarnUser?: string;
     notiTempltEscalation?: string;
     typeRev?: number;
     gtPrgNotifTemplt?: string;
     gtTypeHist?: GtTypeHist;
}