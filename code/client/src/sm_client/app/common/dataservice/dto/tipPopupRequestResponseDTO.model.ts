import { BaseDTO } from '../dto/baseDTO.model';
import { NcCaPopup } from '../domain/ncCaPopup.model';
import { NcPopup } from '../domain/ncPopup.model';
import { NcDisPopup } from '../domain/ncDisPopup.model';
import { NcConclusionPopup } from '../domain/ncConclusionPopup.model';
import { CaGenericPop2 } from '../domain/caGenericPop2.model';

export interface TipPopupRequestResponseDTO extends BaseDTO {
    moduleType?: string;
    ncCaPopupList?: NcCaPopup[];
    ncDisPopupList?: NcDisPopup[];
    ncPopupList?: NcPopup[];
    popupId?: number;
    ncConclusionPopupList?: NcConclusionPopup[];
    caGenericPop2List?: CaGenericPop2[];
}