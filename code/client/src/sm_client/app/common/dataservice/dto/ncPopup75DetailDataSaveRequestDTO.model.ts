import { NcBaseDTO } from '../dto/ncBaseDTO.model';
import { NcTracePopupDetail } from '../domain/ncTracePopupDetail.model';
export interface NcPopup75DetailDataSaveRequestDTO extends NcBaseDTO {
    ncTracePopupDetailInfo?: NcTracePopupDetail[];
    isDeleting?: boolean;
}