import {DomainBase} from "./domainBase.model";

export interface IpSkipLot extends DomainBase{
      partNumber ?: string;
      partRevision ?: string;
      operationCode ?: string;
      partGroup ?: string;
      lotsSkipped ?: number;
      currentSkipped ?: number;
      lastSkipDate ?: Date;
      lastSkipSn ?: number;
      lastInspection ?: Date;
      overrideDays ?: number;
      qualLotsReq ?: number;
      qualLotsCompl ?: number;
      qualDays ?: number;
      rStatus ?: string;
      businessUnit ?: string;
      revision ?: number;
      whoModified ?: string;
      dateModified ?: Date;
      ipSkipLotPk ?: number;
}
