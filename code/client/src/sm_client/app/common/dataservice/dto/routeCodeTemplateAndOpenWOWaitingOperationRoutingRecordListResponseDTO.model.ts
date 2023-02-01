import { BaseDTO } from '../dto/baseDTO.model';
import { OpenWOWaitingOperationRoutingRecordResponseDTO } from '../dto/openWOWaitingOperationRoutingRecordResponseDTO.model';
import { RouteCodeTemplateResponseDTO } from '../dto/routeCodeTemplateResponseDTO.model';
export interface RouteCodeTemplateAndOpenWOWaitingOperationRoutingRecordListResponseDTO extends BaseDTO {
    openWOWaitingOperationRoutingList?: OpenWOWaitingOperationRoutingRecordResponseDTO[];
    routeCodeTemplateList?: RouteCodeTemplateResponseDTO[];
}