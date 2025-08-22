// LINT_TAG 866F1BEFAA79CD39B82032E9623E1937331AED33B3908F3D27F0FB0F77B39AB9
'use strict';

import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { RIIdentificationRequestDTO } from "src/sm_client/app/common/dataservice/dto/rIIdentificationRequestDTO.model";
import { RITransactListRequestDTO } from "src/sm_client/app/common/dataservice/dto/rITransactListRequestDTO.model";
import { RiTransactUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/riTransactUpdateRequestDTO.model";
import { SaveRiCommentRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveRiCommentRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})
export class ReceivingInspectionTraceableCodesService {
    constructor(public angularDataService: AngularDataService) {}
    getRIIdent(params: RIIdentificationRequestDTO) {
        return this.angularDataService.getRIIdent(params).pipe(map(response => response.body));
    }

    saveRITransactList(params: RITransactListRequestDTO) {
        return this.angularDataService.saveRITransactList(params).pipe(map(response => response.body));
    }

    updateSaveRiTransact(params: RiTransactUpdateRequestDTO) {
        return this.angularDataService.updateSaveRiTransact(params).pipe(map(response => response.body));
    }

    saveRiComment(param: SaveRiCommentRequestDTO) {
       return this.angularDataService.saveRiComment(param).pipe(map(response => response.body));
    }

 getListGridColumns(lang: Map<string, string>, domain) {
        let columns: TipGridColumn[] = [
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'beginningSn',
                "caption":      lang["SERIAL_NUMBER"]
            },
            {
                "allowEditing": true,
                "alignment":    'center',
                "dataField":    'inventoryItemNumber',
                "caption":      lang["INVENTORY_ITEM_NUMBER"]
            },
            {
                "allowEditing": true,
                "alignment":    'center',
                "dataField":    'dateCode',
                "caption":      lang["DATE_CODE"]
            },
            {
                "allowEditing": true,
                "alignment":    'center',
                "dataField":    'lotCode',
                "caption":      lang["LOT_CODE"]
            },
            {
                "allowEditing": true,
                "alignment":    'center',
                "dataField":    'heatCode',
                "caption":      lang["HEAT_CODE"]
            },
            {
                "allowEditing": true,
                "alignment":    'center',
                "dataType":     'date',
                "dataField":    'shelfLifeExpire',
                "caption":      lang["SHELF_LIFE_EXPIRATION"]
            },
            {
                "allowEditing": true,
                "alignment":    'center',
                "dataField":    'manufacturer',
                "caption":      lang["MANUFACTURER"],
                "cellTemplate": "manufacturerViewTemplate",
                "editCellTemplate": "manufacturerEditTemplate",
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'manufacturerDesc',
                "caption":      lang["MANUFACTURER_DESCRIPTION"]
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'systemLot',
                "caption":      lang["SYSTEM_LOT"]
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'traceCode',
                "caption":      lang["TRACE_CODE"]
            },
            {
                "allowEditing": domain.riPwAdmin ? (domain.riPwAdmin.editQtysOnMaint != 'T' ? false : true) : false,
                "alignment":    'center',
                "dataField":    'qtySn',
                "caption":      lang["QUANTITY"]
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'supplierSn',
                "caption":      lang["SUPPLIER_SERIAL_NUMBER"]
            },
            // {
            //     alignment: 'center',
            //     dataField: 'revisedBy',
            //     caption: lang.REVISED_BY
            // },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'riNcsn',
                "caption":      lang["NC_NUMBER"]
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'action',
                "caption":      lang["STATUS"]
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'dateTransact',
                "dataType":     'date',
                "caption":      lang["DATE_TRANSACTED"]
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'rawUid',
                "caption":      lang["STORED_UID"]
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'concatenatedUid',
                "caption":      lang["CONCATENATED_UID"]
            },
            {
                "alignment":    "center",
                "dataField":    "custom1",
                "allowEditing": true,
                "caption":      domain.riSetup.custom1Label || lang["CUSTOM1_LABEL"]
            },
            {
                "alignment":    "center",
                "dataField":    "custom2",
                "allowEditing": true,
                "caption":      domain.riSetup.custom2Label || lang["CUSTOM2_LABEL"]
            },
            {
                "alignment":    "center",
                "dataField":    "custom3",
                "allowEditing": true,
                "caption":      domain.riSetup.custom3Label || lang["CUSTOM3_LABEL"]
            },
        ];
        return columns;
    }
   
}

