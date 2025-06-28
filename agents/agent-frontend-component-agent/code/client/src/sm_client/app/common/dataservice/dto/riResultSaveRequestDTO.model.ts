import { RequestDTO } from '../dto/requestDTO.model';
import { RiRecord } from '../domain/riRecord.model';
import { RiTransact } from '../domain/riTransact.model';
import { RiFirstArticle } from '../domain/riFirstArticle.model';
import { RiFirstArticleTransact } from '../domain/riFirstArticleTransact.model';
export interface RiResultSaveRequestDTO extends RequestDTO {
    risn?: number;
    businessUnit?: string;
    completeInspection?: boolean;
    riRecord?: RiRecord;
    transactList?: RiTransact[];
    inspectorMemoText?: string;
    inspectorMemoChanged?: boolean;
    riFirstArticle?: RiFirstArticle;
    faiScopeMemoText?: string;
    faiScopeMemoChanged?: boolean;
    faTransList?: RiFirstArticleTransact[];
    userAcceptedWarnings?: string[];
    updatedQtyFromNc?: boolean;
    approvalToggle?: boolean;
    userAcceptedAllWarnings?: boolean;
    isFromNC?: boolean;
    editClosedComment?: string;
}