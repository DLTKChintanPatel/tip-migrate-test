import { NcTracePopupDetail } from '../domain/ncTracePopupDetail.model';
export interface NcTracePopupDetailInfoDTO extends NcTracePopupDetail {
    partDesc?: string;
    partCritDesc?: string;
}