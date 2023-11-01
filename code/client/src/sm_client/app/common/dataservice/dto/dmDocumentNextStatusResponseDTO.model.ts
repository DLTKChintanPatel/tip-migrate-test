import { BaseDTO } from '../dto/baseDTO.model';
import { DmDocument } from '../domain/dmDocument.model';
import { DmAppr } from '../domain/dmAppr.model';
import { DmNotifications } from '../domain/dmNotifications.model';
import { DmChildDocsResponseDTO } from '../dto/dmChildDocsResponseDTO.model';
import { GApprGroupsToLoginRel } from '../domain/gApprGroupsToLoginRel.model';
import { DmDocumentResultDTO } from './dmDocumentResultDTO.model';
export interface DmDocumentNextStatusResponseDTO extends BaseDTO {
    dmDocument?: DmDocument;
    isCreateApprovalGroup?: boolean;
    dmApprGroup?: DmAppr[];
    dmNotifications?: DmNotifications[];
    childDocs?: DmChildDocsResponseDTO[];
    loginIdList?: GApprGroupsToLoginRel[];
    childDocsFailures?: DmChildDocsResponseDTO[];
    dmSnListToAcknowledge?: number[];
}