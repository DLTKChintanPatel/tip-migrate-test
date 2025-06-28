import { BaseDTO } from '../dto/baseDTO.model';
import { DmDocument } from '../domain/dmDocument.model';
import { DmDocumentToKeyword } from '../domain/dmDocumentToKeyword.model';
import { DmAppr } from '../domain/dmAppr.model';
export interface DmDcoumentManagementResponseDTO extends BaseDTO {
    dmDocument?: DmDocument;
    dmDocumentToKeywordList?: DmDocumentToKeyword[];
    dmApprGroup?: DmAppr[];
    validationFailed?: boolean;
}