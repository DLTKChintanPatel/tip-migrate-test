import { BaseDTO } from '../dto/baseDTO.model';
import { DmDocument } from '../domain/dmDocument.model';
import { DmAppr } from '../domain/dmAppr.model';
import { DmChildDocsResponseDTO } from '../dto/dmChildDocsResponseDTO.model';
import { DmCustomersDTO } from '../dto/dmCustomersDTO.model';
import { DmSupplierDTO } from '../dto/dmSupplierDTO.model';
import { DmItemDTO } from '../dto/dmItemDTO.model';
import { DmReleased } from '../domain/dmReleased.model';
import { DmType } from '../domain/dmType.model';
import { DmNotifications } from '../domain/dmNotifications.model';
import { DmAging } from '../domain/dmAging.model';
import { DmDocumentToKeyword } from '../domain/dmDocumentToKeyword.model';
export interface DmRecordGetResponseDTO extends BaseDTO {
    dmRecord?: DmDocument;
    approvals?: DmAppr[];
    childDocs?: DmChildDocsResponseDTO[];
    customers?: DmCustomersDTO[];
    suppliers?: DmSupplierDTO[];
    items?: DmItemDTO[];
    released?: DmReleased;
    dmType?: DmType;
    releasedList?: DmReleased[];
    dmNotoficationsList?: DmNotifications[];
    history?: DmAging[];
    keyword?: DmDocumentToKeyword[];
}