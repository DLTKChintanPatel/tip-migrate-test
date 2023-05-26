import { BaseInterface } from "./baseInterface.model";




export interface GSerialAssign extends BaseInterface {
     GSerialAssignPk?: number;
     serialnum?: string;
     partNumber?: string;
     workOrder?: string;
     operator?: string;
     opdatetime?: string|Date;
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
     fromHost?: string;
     hostMrpType?: string;
     hostOrganization?: string;
     hostLastImportDate?: Date;
     commentsText?: string;
     modelNumber?: string;
     itemType?: string;
     isScrapped?: boolean;
}