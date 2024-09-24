import { BaseDTO } from '../dto/baseDTO.model';
import { NcCaPopup } from '../domain/ncCaPopup.model';
import { NcPopup } from '../domain/ncPopup.model';
import { NcDisPopup } from '../domain/ncDisPopup.model';
import { NcConclusionPopup } from '../domain/ncConclusionPopup.model';
import { NcGenericPop6 } from '../domain/ncGenericPop6.model';
import { NcMarineLocationPopup } from '../domain/ncMarineLocationPopup.model';

export interface TipPopupRequestResponseDTO extends BaseDTO {
    moduleType?: string;
    popupId?: number;
    containsDefault?: boolean;
    ncCaPopupList?: NcCaPopup[];
    ncDisPopupList?: NcDisPopup[];
    ncPopupList?: NcPopup[];
    ncMarineLocationPopupList?: NcMarineLocationPopup[];
    ncConclusionPopupList?: NcConclusionPopup[];
    ncGenericPop6List?: NcGenericPop6[];
}