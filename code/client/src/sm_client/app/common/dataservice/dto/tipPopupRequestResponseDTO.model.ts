import { BaseDTO } from '../dto/baseDTO.model';
import { NcCaPopup } from '../domain/ncCaPopup.model';
import { NcPopup } from '../domain/ncPopup.model';
import { NcDisPopup } from '../domain/ncDisPopup.model';
import { NcConclusionPopup } from '../domain/ncConclusionPopup.model';
import { NcGenericPop6 } from '../domain/ncGenericPop6.model';
import { NcMarineLocationPopup } from '../domain/ncMarineLocationPopup.model';
import { NcClsPopup } from '../domain/ncClsPopup.model';
import { NcPdPopup } from '../domain/ncPdPopup.model';
import { NcGenericPop5 } from '../domain/ncGenericPop5.model';
import { NcGenericPop1 } from '../domain/ncGenericPop1.model';
import { CaConclusionPopup } from './caConclusionPopup.model';
import { NcGenericPop10 } from '../domain/ncGenericPop10.model';
import { CaGenericPop2 } from '../domain/caGenericPop2.model';
import { CaGenericPop1 } from '../domain/caGenericPop1.model';
import { NcCustInterfacePopup2 } from '../domain/ncCustInterfacePopup2.model';
import { NcGenericPop13 } from '../domain/ncGenericPop13.model';
import { NcWorkCenterPopup } from '../domain/ncWorkCenterPopup.model';
import { NcGenericPop7 } from '../domain/ncGenericPop7.model';
import { NcDeviceHistoryPopup } from '../domain/ncDeviceHistoryPopup.model';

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
    ncGenericPop5List?: NcGenericPop5[];
    ncGenericPopup1List?: NcGenericPop1[];
    caConclusionPopupList?: CaConclusionPopup[];
    ncGenericPop10List?: NcGenericPop10[];
    caGenericPop2List?: CaGenericPop2[];
    caGenericPop1List?: CaGenericPop1[];
    ncCustInterfacePopup2List?: NcCustInterfacePopup2[];
    ncGenericPop13List?: NcGenericPop13[];
    ncWorkCenterPopupList?: NcWorkCenterPopup[];
    ncGenericPop7List?: NcGenericPop7[];
    ncDeviceHistoryPopupList?: NcDeviceHistoryPopup[];
    ncGenericPop4List?: NcGenericPop1[]; // Application uses NC_GENERIC_POP1 table for NC Generic Popup 4
}
