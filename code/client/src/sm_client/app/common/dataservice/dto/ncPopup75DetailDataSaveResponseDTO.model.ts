import { BaseDTO } from '../dto/baseDTO.model';
import { NcTracePopupDetailInfoDTO } from '../dto/ncTracePopupDetailInfoDTO.model';
export interface NcPopup75DetailDataSaveResponseDTO extends BaseDTO {
    popUp75PnList?: NcTracePopupDetailInfoDTO[];
}