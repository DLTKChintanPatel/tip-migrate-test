import { BaseInterface } from "./baseInterface.model";
import { GtType } from "./gtType.model";



export interface GtTypeExt  {
     gtTypePk?: number;
     businessUnit?: string;
     typeRev?: number;
     gtype?: string;
     notiTempltWarnUser?: string;
     notiTempltEscalation?: string;
     gtPrgNotifTemplt?: string;
     gtType?: GtType;
}