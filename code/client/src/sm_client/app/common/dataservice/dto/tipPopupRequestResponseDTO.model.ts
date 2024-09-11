import { BaseDTO } from '../dto/baseDTO.model';
import { NcCaPopup } from '../domain/ncCaPopup.model';
import { NcPopup } from '../domain/ncPopup.model';
import { NcDisPopup } from '../domain/ncDisPopup.model';
import { NcPdPopup } from '../domain/ncPdPopup.model';

export interface TipPopupRequestResponseDTO extends BaseDTO {
    moduleType?: string;
    ncCaPopupList?: NcCaPopup[];
    ncDisPopupList?: NcDisPopup[];
    ncPopupList?: NcPopup[];
    ncPdPopupList?: NcPdPopup[];
    popupId?: number;
}