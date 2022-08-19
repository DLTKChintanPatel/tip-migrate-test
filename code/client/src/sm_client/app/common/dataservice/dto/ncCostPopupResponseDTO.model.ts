import { BaseDTO } from '../dto/baseDTO.model';
import { GDllForms } from '../domain/gDllForms.model';
import { NcCostPopup } from '../domain/ncCostPopup.model';
export interface NcCostPopupResponseDTO extends BaseDTO {
    gDllFormsRec?: GDllForms;
    ncCostPopup?: NcCostPopup;
}