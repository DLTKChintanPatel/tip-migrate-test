import {BaseDTO} from "./baseDTO.model";

export interface SerialDTO extends BaseDTO{
      serialNum ?: string;
      mrpStatus ?: string;
     dateTransact?: Date;
     ipTransactSn ?: number;
     childNcsn ?: number;
      childNcsnStatus ?: string;
     childNcNumber ?: string;
     ipTransactPk ?: number;
     ipsn ?: number;
      partNumber ?: string;
      RStatus ?: string;
      whoResp ?: string;
      businessUnit ?: string;
      uidConfirmed ?: string;
     dateConfirmed?: Date;
      whoConfirmed ?: string;
      storedUid ?: string;
      rawUid ?: string;
      concatenatedUid ?: string;
     quantity ?: number;
      heatCode ?: string;
      dateCode ?: string;
      lotCode ?: string;
      configCreated ?: string;
}
