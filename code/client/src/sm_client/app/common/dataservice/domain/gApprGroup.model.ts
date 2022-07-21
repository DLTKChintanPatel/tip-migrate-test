import { BaseInterface } from "./baseInterface.model";



export interface GApprGroups extends BaseInterface {
      GApprGroupsPk?: number;
      approvalGroup?: string;
      groupName?: string;
      ncEmailUser?: string;
      caEmailUser?: string;
      amEmailUser?: string;
      businessUnit?: string;
      chEmailUser?: string;
      tmEmailUser?: string;
      forceLoginidUse?: string;
      sendReminderEmail?: string;
      RStatus?: string;
}