// LINT_TAG 1CEABA0BFB8B2018161C120E5A495D143DED19F4870EB03B0BF75460F337D90F
'use strict';

import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GetRiTransactListRequestDTO } from "src/sm_client/app/common/dataservice/dto/getRiTransactListRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { RiSetup } from "src/sm_client/app/common/dataservice/domain/riSetup.model";
@Injectable({
    providedIn: 'root',
})
export class RITraceabilityService {
    constructor(public angularDataService: AngularDataService) {}

    getRiTransactList(params: GetRiTransactListRequestDTO) {
        return this.angularDataService.getRiTransactList(params).pipe(map(response => response.body));
     }

    getAllColumns(lang: Map<string, string>, riSetup: RiSetup) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'RITraceabilityGrid1',
                "alignment":    "center",
                "dataField":    "beginningSn",
                "caption":      lang['SERIAL_NUMBER'],
                "allowEditing": false
            },
            {
				"id":	'RITraceabilityGrid2',
                "alignment":     "center",
                "dataField":     "lotCode",
                "caption":       lang['LOT_CODE'],
                "allowEditing":  true,
                "customizeText":  (cell) =>{
                    return cell.valueText.toUpperCase();
                }
            },
            {
                "alignment":    "center",
                "dataField":    "shelfLifeExpire",
                "dataType":     "date",
                "caption":      lang['SHELF_LIFE_EXPIRATION'],
                "allowEditing": true
            },
            {
                "alignment":    "center",
                "dataField":    "qtySn",
                "caption":      lang['QUANTITY'],
                "dataType":     "number",
                "allowEditing": true
            },
            {
                "alignment":     "center",
                "dataField":     "dateCode",
                "caption":       lang['DATE_CODE'],
                "allowEditing":  true,
                "customizeText":  (cell)=> {
                    return cell.valueText.toUpperCase();
                }
            },
            {
                "alignment":     "center",
                "dataField":     "heatCode",
                "caption":       lang['HEAT_CODE'],
                "allowEditing":  true,
                "customizeText":  (cell) => {
                    return cell.valueText.toUpperCase();
                }
            },
            {
                "alignment":    "center",
                "dataField":    "manufacturer",
                "caption":      lang['MANUFACTURER'],
                "allowEditing": true,
                "cellTemplate": "manufacturerViewTemplate",
                "editCellTemplate": "manufacturerEditTemplate",
            },
            {
                "alignment":    "center",
                "dataField":    "manufacturerDesc",
                "caption":      lang['MANUFACTURER_DESCRIPTION'],
                "allowEditing": false
            },
            {
                "alignment":    "center",
                "dataField":    "traceCode",
                "caption":      lang['TRACE_CODE'],
                "allowEditing": false
            },
            {
                "alignment":     "center",
                "dataField":     "inventoryItemNumber",
                "caption":       lang['INVENTORY_ITEM_NUMBER'],
                "allowEditing":  false,
                "customizeText":  (cell) => {
                    return cell.valueText.toUpperCase();
                }
            },
            {
                "alignment":    "center",
                "dataField":    "systemLot",
                "caption":      lang['SYSTEM_LOT'],
                "allowEditing": true
            },
            {
                "alignment":    "center",
                "dataField":    "hostOrderNumber",
                "caption":      lang['HOST_ORDER_NUMBER'],
                "allowEditing": false
            },
            {
                "alignment":    "center",
                "dataField":    "custom1",
                "allowEditing": true,
                "caption":      riSetup.custom1Label || lang['CUSTOM1_LABEL']
            },
            {
                "alignment":    "center",
                "dataField":    "custom2",
                "allowEditing": true,
                "caption":      riSetup.custom2Label || lang['CUSTOM2_LABEL']
            },
            {
                "alignment":    "center",
                "dataField":    "custom3",
                "allowEditing": true,
                "caption":      riSetup.custom3Label || lang['CUSTOM3_LABEL']
            },
        ];
        return columns;
    }

}

