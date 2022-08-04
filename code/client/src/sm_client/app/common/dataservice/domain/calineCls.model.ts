import { DomainBase } from '../domain/domainBase.model';
export interface CalineCls extends DomainBase {
    calineClsPk?: number;
    casn?: number;
    caLetter?: string;
    closureMtsn?: number;
    revisedBy?: string;
    revisedDate?: string;
    attachmentGrp?: number;
    businessUnit?: string;
    revision?: number;
    isTextRevised?: string;
    caLetterOrd?: number;
    isAttachmentRevised?: string;
    teamRecognized?: string;
    teamRecognizedBy?: string;
    dateTeamRecognized?: string;
    isLetterDeleted?: string;
    closureComment?: string;
}