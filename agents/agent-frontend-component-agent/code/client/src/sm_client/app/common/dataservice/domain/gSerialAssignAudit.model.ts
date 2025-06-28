import {DomainBase} from "./domainBase.model";

export interface GSerialAssignAudit extends DomainBase{
      GSerialAssignAuditPk?: number;
      serialnum ?: string;
      partNumber?: string;
      workOrder?: string;
      operator?: string;
      opdatetime?: Date;
      assignRevision?: string;
      lastOperation?: string;
      custSerialNumber?: string;
      salesOrderNum?: string;
      businessUnit?: string;
      revision?: number;
      whoModified?: string;
      dateModified?: Date;
      storedUid?: string;
      rawUid?: string;
      concatenatedUid?: string;
      labelPrinted?: string;
      contract?: string;
      contractLine?: number;
      assetId?: string;
      customerNumber?: string;
      assetNumber?: number;
      locateCode?: string;
      custSnMtsn?: number;
      custSnAttachmentGrp?: number;
      isCustSnAttachmentRevised?: string;
      isCustSnTextRevised?: string;
      project?: string;
      GSerialAssignPk?: number;
      fromHost?: string;
      hostMrpType?: string;
      hostOrganization?: string;
      hostLastImportDate?: Date;
}
