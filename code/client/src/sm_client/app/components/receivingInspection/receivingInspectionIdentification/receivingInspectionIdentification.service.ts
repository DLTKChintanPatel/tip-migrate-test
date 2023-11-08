// LINT_TAG A623C5F450C8FBA39339BA55113E1C9D5F169A85A40B41CA8D51CA35F6A69DB3
'use strict';
import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "../../tipBasicComponents/grid/grid.types";
import { RIIdentificationRequestDTO } from "src/sm_client/app/common/dataservice/dto/rIIdentificationRequestDTO.model";
import { RITransactListRequestDTO } from "src/sm_client/app/common/dataservice/dto/rITransactListRequestDTO.model";
import { ItemMasterRequestDTO } from "src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model";
import { FindFormProjectListRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormProjectListRequestDTO.model";
import { FindFormModelNumberRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormModelNumberRequestDTO.model";
import { SupplierNameRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model";
import { FindFormPartCriticalityRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormPartCriticalityRequestDTO.model";
import { LocationCodeListRequestDTO } from "src/sm_client/app/common/dataservice/dto/locationCodeListRequestDTO.model";

@Injectable({
    providedIn: 'root',
  })
export class ReceivingInspectionIdentificationService {
    constructor(private angularDataService: AngularDataService) {
    }

    getRIIdent(params: RIIdentificationRequestDTO) {
        return this.angularDataService.getRIIdent(params).pipe(map(result => result.body));
    }
    saveRITransactList(params: RITransactListRequestDTO) {
        return this.angularDataService.saveRITransactList(params).pipe(map(result => result.body));
    }

    getItemMaster(params: ItemMasterRequestDTO) {
        return this.angularDataService.getItemMaster(params).pipe(map(result => result.body));
    }

    getProjectList(params: FindFormProjectListRequestDTO) {
        return this.angularDataService.getProjectList(params).pipe(map(result => result.body));
    }

    getModelNumberInfo(params: FindFormModelNumberRequestDTO) {
        return this.angularDataService.getModelNumberInfo(params).pipe(map(result => result.body));
    }
    
    getSupplierName(params: SupplierNameRequestDTO) {
        return this.angularDataService.getSupplierName(params).pipe(map(result => result.body));
    }
    
    findPartCriticality(params: FindFormPartCriticalityRequestDTO, hidePanel?: boolean) {
        return this.angularDataService.findPartCriticality(params, hidePanel);
    }

    getLocationFactoryRelList(params: LocationCodeListRequestDTO) {
        return this.angularDataService.getLocationFactoryRelList(params).pipe(map(response => response.body));
    }

    getListGridColumns(lang: Map<string, string>) {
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
