import { BaseInterface } from "./baseInterface.model";

export class GNotificationTemplate implements BaseInterface {
    gNotificationTemplatePk?: number;
    description?: string;
    businessUnit?: string;
    moduleType?: string;
    subject?: string;
    fromEmail?: string;
    revisedBy?: string;
    dateRevised?: Date;
    content?: string;
    //non-db fields
    contentText?: string;
}