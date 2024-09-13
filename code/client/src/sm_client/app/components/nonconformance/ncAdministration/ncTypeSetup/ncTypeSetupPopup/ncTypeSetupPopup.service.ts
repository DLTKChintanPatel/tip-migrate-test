// LINT_TAG FD4E992A19B797076C28ABCA4B0E45BF4AD91DAAA6F4A5F8C973AB58A79DA00
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {TIP_POPUP_IDS} from "src/sm_client/app/components/common/enums-angular";

@Injectable({
  providedIn: 'root',
})
export class NcTypeSetupPopupService {

    constructor(public angularDataService: AngularDataService) {
    }

    getPopupListData(params) {
      return this.angularDataService.getPopupListData(params).pipe(map(response => response.body));
    }

    getNcPopupIds() {
      return  [TIP_POPUP_IDS.NC_CA_POPUP,
        TIP_POPUP_IDS.NC_COST_POPUP,
        TIP_POPUP_IDS.TRCABLE_SUBCOM_INFO_POPUP,
        TIP_POPUP_IDS.NC_5_WHY_POPUP,
        TIP_POPUP_IDS.NC_PREDISP_POPUP_2,
        TIP_POPUP_IDS.NC_PREDISP_POPUP_7,
        TIP_POPUP_IDS.NC_DIS_POPUP_4,
        TIP_POPUP_IDS.NC_WD_POPUP_2,
        TIP_POPUP_IDS.NC_DISP_POPUP_3,
        TIP_POPUP_IDS.NC_PREDISP_POPUP_4,
        TIP_POPUP_IDS.NC_PREDISP_POPUP_1,
        TIP_POPUP_IDS.NC_DISP_POPUP_3,
        TIP_POPUP_IDS.NC_PURCHASING_POPUP_1,
      ]
    }
}
