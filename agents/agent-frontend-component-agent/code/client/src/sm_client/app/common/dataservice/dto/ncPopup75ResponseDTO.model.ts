import { BaseDTO } from '../dto/baseDTO.model';
import { Popup75InfoObjDTO } from '../dto/popup75InfoObjDTO.model';
import { NcTracePopupHeader } from '../domain/ncTracePopupHeader.model';
import { NcTracePopupDetailInfoDTO } from '../dto/ncTracePopupDetailInfoDTO.model';
import { GDllForms } from '../domain/gDllForms.model';
export interface NcPopup75ResponseDTO extends BaseDTO {
    popup75InfoObj?: Popup75InfoObjDTO;
    ncTracePopupHeader?: NcTracePopupHeader;
    popUp75PnList?: NcTracePopupDetailInfoDTO[];
    gDllFormsRec?: GDllForms;
}