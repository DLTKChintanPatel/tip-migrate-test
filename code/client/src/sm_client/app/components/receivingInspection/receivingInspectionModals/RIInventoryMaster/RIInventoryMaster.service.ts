// LINT_TAG 1B3C026989719FE05B32DD54C0FF2E741C0520F05C2441F63241B252644135A8
'use strict';

import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { AssociatedInventoryRequestDTO } from "src/sm_client/app/common/dataservice/dto/associatedInventoryRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
@Injectable({
    providedIn: 'root',
})
export class RIInventoryMasterService {
    constructor(public angularDataService: AngularDataService) {}

    getAssociatedInventories(params: AssociatedInventoryRequestDTO) {
        return this.angularDataService.getAssociatedInventories(params).pipe(map(response => response.body));
     }

    getRiInventoryGridColumns(lang: Map<string, string> ) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'RIInventoryMasterGrid1',
                alignment: 'center',
                dataField: 'inventoryItemNumber',
                caption: lang['INVENTORY_ITEM_NUMBER']
            },
            {
				"id":	'RIInventoryMasterGrid2',
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang['PART_NUMBER']
            },
            {
				"id":	'RIInventoryMasterGrid3',
                alignment: 'center',
                dataField: 'lotCode',
                caption: lang['LOT_CODE']
            },
            {
				"id":	'RIInventoryMasterGrid4',
                alignment: 'center',
                dataField: 'container',
                caption: lang['CONTAINER']
            },
            {
				"id":	'RIInventoryMasterGrid5',
                alignment: 'center',
                dataField: 'dateOfInventory',
                caption: lang['DATE_OF_INVENTORY']
            },
            {
				"id":	'RIInventoryMasterGrid6',
                alignment: 'center',
                dataField: 'receivedBy',
                caption: lang['RECEIVED_BY']
            },
            {
				"id":	'RIInventoryMasterGrid7',
                alignment: 'center',
                dataField: 'supplier',
                caption: lang['SUPPLIER']
            },
            {
				"id":	'RIInventoryMasterGrid8',
                alignment: 'center',
                dataField: 'siteCode',
                caption: lang['SITE_CODE']
            },
            {
				"id":	'RIInventoryMasterGrid9',
                alignment: 'center',
                dataField: 'poNumber',
                caption: lang['PO_NUMBER']
            },
            {
				"id":	'RIInventoryMasterGrid10',
                alignment: 'center',
                dataField: 'poLine',
                caption: lang['PO_LINE_NUMBER']
            },
            {
				"id":	'RIInventoryMasterGrid11',
                alignment: 'center',
                dataField: 'shelfLifeExpirationDate',
                caption: lang['SHELF_LIFE_EXPIRATION_DATE']
            }
        ];
        return columns;
    }
}

