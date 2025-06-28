import { BaseInterface } from "./baseInterface.model";


export interface RiSkipLotTmpl extends BaseInterface {
     riSkipLotTmplPk?: number;
     partGroup?: string;
     skipFrequency?: number;
     overrideDays?: number;
     qualLotsReq?: number;
     RStatus?: string;
     businessUnit?: string;
}