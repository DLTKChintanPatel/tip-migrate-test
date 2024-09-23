import { BaseDTO } from '../dto/baseDTO.model';
import { NcCaPopup } from '../domain/ncCaPopup.model';
import { NcPopup } from '../domain/ncPopup.model';
import { NcDisPopup } from '../domain/ncDisPopup.model';
import { NcConclusionPopup } from '../domain/ncConclusionPopup.model';
import { NcClsPopup } from '../domain/ncClsPopup.model';

export interface TipPopupRequestResponseDTO extends BaseDTO {
    moduleType?: string;
    ncCaPopupList?: NcCaPopup[];
    ncDisPopupList?: NcDisPopup[];
    ncPopupList?: NcPopup[];
    popupId?: number;
    ncConclusionPopupList?: NcConclusionPopup[];
    ncConcProdPemitPopupList?: NcClsPopup[];
}