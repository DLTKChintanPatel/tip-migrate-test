import { BaseDTO } from '../dto/baseDTO.model';
import { NcCaPopup } from '../domain/ncCaPopup.model';
import { NcPopup } from '../domain/ncPopup.model';
import { NcDisPopup } from '../domain/ncDisPopup.model';
import { NcConclusionPopup } from '../domain/ncConclusionPopup.model';
import { NcGenericPop6 } from '../domain/ncGenericPop6.model';
import { NcMarineLocationPopup } from '../domain/ncMarineLocationPopup.model';
import { NcClsPopup } from '../domain/ncClsPopup.model';
import { NcPdPopup } from '../domain/ncPdPopup.model';
import { NcGenericPop13 } from '../domain/ncGenericPop13.model';

export interface TipPopupRequestResponseDTO extends BaseDTO {
    moduleType?: string;
    popupId?: number;
    containsDefault?: boolean;
    ncCaPopupList?: NcCaPopup[];
    ncDisPopupList?: NcDisPopup[];
    ncPopupList?: NcPopup[];
    ncMarineLocationPopupList?: NcMarineLocationPopup[];
    ncPdPopupList?: NcPdPopup[];
    ncConclusionPopupList?: NcConclusionPopup[];
    ncGenericPop6List?: NcGenericPop6[];
    ncConcProdPemitPopupList?: NcClsPopup[];
    ncGenericPop13List?: NcGenericPop13[];
}
