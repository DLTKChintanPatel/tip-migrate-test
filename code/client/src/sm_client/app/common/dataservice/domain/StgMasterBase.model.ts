import { StgBase } from "./StgBase.model";

export class StgMasterBase extends StgBase  {
    hostLastModifiedDate?: Date;
    hostLastImportDate?: Date;
    hostMrpType?: string;
    hostOrganization?: string;
}