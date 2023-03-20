import { DomainBase } from '../domain/domainBase.model';
export interface GEmailMsgWeb extends DomainBase {
    msgId?: number;
    recipientCode?: string;
    recipientType?: string;
    recipntEmailAddr?: string;
    messageType?: string;
    messageText?: string;
    comments?: string;
    enteredDate?: string;
    sentDate?: string;
    rStatus?: string;
    businessUnit?: string;
    messageText2?: string;
    reportType?: string;
    primaryLogins?: string;
    ccLogins?: string;
    ccEmailAddr?: string;
    messageMtsn?: number;
    recipntEmailAddr2?: string;
    ccEmailAddr2?: string;
    documentSn?: number;
    gEmailMsgWebPk?: number;
    siteCode?: string;
    content?: string;
    subject?: string;
    fromEmail?: string;
}