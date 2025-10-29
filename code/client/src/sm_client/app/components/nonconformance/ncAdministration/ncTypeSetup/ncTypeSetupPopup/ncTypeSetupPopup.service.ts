// LINT_TAG FD4E992A19B797076C28ABCA4B0E45BF4AD91DAAA6F4A5F8C973AB58A79DA00
'use strict';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GDllFormsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gDllFormsRequestDTO.model';
import { GDllFormsResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gDllFormsResponseDTO.model';
import {TIP_POPUP_IDS} from "src/sm_client/app/components/common/enums-angular";
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})
export class NcTypeSetupPopupService {

    constructor(public angularDataService: AngularDataService) {
    }

    getPopupListData(params: GDllFormsRequestDTO): Observable<GDllFormsResponseDTO> {
      return this.angularDataService.getPopupListData(params).pipe(map(response => response.body));
    }

    getNcPopupIds() {
      return  [
        TIP_POPUP_IDS.NC_CA_POPUP,
        TIP_POPUP_IDS.NC_COST_POPUP,
        TIP_POPUP_IDS.TRCABLE_SUBCOM_INFO_POPUP,
        TIP_POPUP_IDS.NC_5_WHY_POPUP,
        TIP_POPUP_IDS.NC_PREDISP_POPUP_2,
        TIP_POPUP_IDS.NC_PREDISP_POPUP_7,
        TIP_POPUP_IDS.NC_DIS_POPUP_4,
        TIP_POPUP_IDS.NC_WD_POPUP_2,
        TIP_POPUP_IDS.NC_DISP_POPUP_3,
        TIP_POPUP_IDS.NC_MARINE_LOCATION_POPUP_64,
        TIP_POPUP_IDS.NC_PREDISP_POPUP_4,
        TIP_POPUP_IDS.NC_PREDISP_POPUP_1,
        TIP_POPUP_IDS.NC_CONCLUSION_POPUP,
        TIP_POPUP_IDS.NC_DISP_POPUP_1,
        TIP_POPUP_IDS.NC_GENERIC_POPUP_2,
        TIP_POPUP_IDS.NC_PREDISP_POPUP_3,
        TIP_POPUP_IDS.NC_CONC_PROD_PERMIT_POPUP,
        TIP_POPUP_IDS.NC_PURCHASING_POPUP_1,
        TIP_POPUP_IDS.NC_CLOSURE_POPUP_4,
        TIP_POPUP_IDS.NC_GENERIC_POPUP_1,
        TIP_POPUP_IDS.NC_PREDISP_POPUP_9,
        TIP_POPUP_IDS.NC_CUST_INTERFACE_POPUP,
        TIP_POPUP_IDS.NC_CLS_POPUP_1,
        TIP_POPUP_IDS.NC_CUSTOMER_INTERFACE_POPUP_2,
        TIP_POPUP_IDS.NC_PREDISP_POPUP_13,
        TIP_POPUP_IDS.NC_FAILURE_LEVEL_POPUP,
        TIP_POPUP_IDS.NC_WORK_CENTER_POPUP,
        TIP_POPUP_IDS.NC_DISP_POPUP_7,
        TIP_POPUP_IDS.NC_DEVICE_HISTORY_POPUP,
        TIP_POPUP_IDS.NC_GENERIC_POPUP_4
      ]
    }

    getPopup75SerialNumGridColumns(lang: Map<string, string>): TipGridColumn[] {
      let columns: TipGridColumn[] = [
          {
              "alignment":    'center',
              "dataField":    'sn',
              "caption":      lang["TRACEABLE_SERIAL_NUMBER"],
              "allowEditing": false
          }
      ];
      return columns;
  }

  getPopup75GridColumns(lang: Map<string, string>): TipGridColumn[] {
      let columns: TipGridColumn[] = [
          {
              "alignment": 'center',
              "dataField": 'partNumber',
              "caption":   lang["DETAIL_SUBCOMPONENT_PART_NUMBER"],
          },
          {
              "alignment": 'center',
              "dataField": 'serialNumber',
              "caption":   lang["SERIAL_NUMBER"],
          },
          {
              "alignment":    'center',
              "dataField":    'partDesc',
              "caption":      lang["PART_DESCRIPTION"],
          },
          {
              "alignment":    'center',
              "dataField":    'partCritDesc',
              "caption":      lang["PART_CRITICALITY_DESC"],
          },
          {
              "alignment":    'center',
              "dataField":    'whoModified',
              "caption":      lang["REVISED_BY"],
          },
          {
              "alignment":    'center',
              "dataField":    'dateModified',
              "caption":      lang["DATE_REVISED"]
          }
      ];
      return columns;
  }

}
