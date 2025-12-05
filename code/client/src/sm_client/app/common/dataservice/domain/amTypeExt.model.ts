import { BaseInterface } from "./baseInterface.model";
import { AmType } from "./amType.model";

export interface AmTypeExt extends BaseInterface {
    amTypePk?: number;
    businessUnit?: string;
    auditTypeCode?: string;
    typeRev?: number;
    notiTempltWarnUser?: string;
    notiTempltAssigned?: string;
    notiTempltAudited?: string;
    notiTempltEscalation?: string;
    useAmTypePassFailCodeRel?: string;
    amType?: AmType;
}