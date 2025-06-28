import { BaseInterface } from "./baseInterface.model";

export class GFracasIdentifier implements BaseInterface {
    gfracasIdentifierPk?: number;
    fracasIdentifier?: string;
    description?: string;
    rstatus?: string;
    businessUnit?: string;
    revisedBy?: string;
    dateRevised?: string;
}