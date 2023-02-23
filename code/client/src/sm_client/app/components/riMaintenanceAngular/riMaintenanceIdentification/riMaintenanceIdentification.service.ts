// LINT_TAG 60AF8A08F4BB551BDF395FC320BD2E6DF698E9A9023550DDBA706263A31DF676
'use strict';

import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ItemMasterRequestDTO } from "src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model";
import { RIIdentificationRequestDTO } from "src/sm_client/app/common/dataservice/dto/rIIdentificationRequestDTO.model";
import { RITransactListRequestDTO } from "src/sm_client/app/common/dataservice/dto/rITransactListRequestDTO.model";
import { TipGridColumn } from "../../tipBasicComponents/grid/grid.types";
@Injectable({
    providedIn: 'root',
  })
export class ReceivingInspectionIdentificationService {
    constructor(public angularDataService: AngularDataService) {}

    getRIIdent(params: RIIdentificationRequestDTO) {
        //return this.dataService.getRIIdent(params).then(result => result.data);
        return this.angularDataService.getRIIdent(params).pipe(map(response => response.body));
    }

    saveRITransactList(params: RITransactListRequestDTO) {
        //return this.dataService.saveRITransactList(params).then(result => result.data);
        return this.angularDataService.saveRITransactList(params).pipe(map(response => response.body));
    }

    getItemMaster(params: ItemMasterRequestDTO, hideLoadPanel: boolean) {
        //return this.dataService.getItemMaster(params, hideLoadPanel).then(result => result.data);
        return this.angularDataService.getItemMaster(params).pipe(map(response => response.body));
    }

    getListGridColumns(lang:  Map<string, string>) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'lotQty',
                "caption":   lang["LOT_QUANTITY"]
            },
            {
                "alignment": 'center',
                "dataField": 'scheduleDate',
                "dataType":  'date',
                "caption":   lang["DATE_SCHEDULED"]
            },
            {
                "alignment": 'center',
                "dataField": 'dateOrgPromised',
                "dataType":  'date',
                "caption":   lang["DATE_ORIGINALLY_PROMISED"]
            },
            {
                "alignment": 'center',
                "dataField": 'hostOrderNumber',
                "caption":   lang["HOST_ORDER_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'shipmentNum',
                "caption":   lang["SHIPMENT_NUMBER"]
            },
        ];
        return columns;
    }

   
}


