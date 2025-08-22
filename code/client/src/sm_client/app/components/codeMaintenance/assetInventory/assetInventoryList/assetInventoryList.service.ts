// LINT_TAG 55E4FB13F6DF5415BBA4247F73243E321AD32FF67423B568CCA328ED6BA9D5CF
'use strict';

import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { map } from 'rxjs/operators';
import { GtMasterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtMasterRequestDTO.model';
import { GtMasterDeleteReactivetDTO } from 'src/sm_client/app/common/dataservice/dto/gtMasterDeleteReactiveDTO.model';
import { AssetInventoryUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/assetInventoryUpdateRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class AssetInventoryListService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
      this.angularDataService = angularDataService;
    }

    getGTMasterRecord(params: GtMasterRequestDTO) {
        return this.angularDataService.getGTMasterRecord(params).pipe(
          map(response => response.body)
        );
    }

    deleteReactiveGtMaster(params: GtMasterDeleteReactivetDTO) {
        return this.angularDataService.deleteReactiveGtMaster(params).pipe(
          map(response => response.body)
        );
    }

    saveUpdateAssetinventory(params: AssetInventoryUpdateRequestDTO) {
        return this.angularDataService.saveUpdateAssetinventory(params).pipe(
          map(response => response.body)
        );
    }

    getListGridColumns(lang: Map<string, string>, toolOptions: string) {
        let columns : Array<TipGridColumn> = [];
        if (toolOptions === "E") {
            columns = this.getListGridColumnsEmployee( lang );
        }
        if (toolOptions === "S") {
            columns = this.getListGridColumnsSupplier( lang );
        }
        if (toolOptions === "N") {
            columns = this.getListGridColumnsNot( lang );
        }
        return columns;
    }

    getListGridColumnsEmployee(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'assetInventoryListGrid1',
                "alignment": 'center',
                "dataField": 'updatedRecord',
                "caption":   lang["UPDATED_RECORD"]
            },
            {
				"id":	'assetInventoryListGrid2',
                "alignment":    'center',
                "dataField":    'toolNum',
                "caption":      lang["ASSET_NUMBER"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
				"id":	'assetInventoryListGrid3',
                "alignment":    'center',
                "dataField":    'toolNumStatus',
                "caption":      lang["TOOL_STATUS"],
                "allowEditing": false,
                "cssClass":     'readonly',

            },
            {
				"id":	'assetInventoryListGrid4',
                "alignment":    'center',
                "dataField":    'locationCode',
                "caption":      lang["LOCATION_CODE"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
				"id":	'assetInventoryListGrid5',
                "alignment":    'center',
                "dataField":    'VNumber',
                "caption":      lang["REQUESTING_EMPLOYEE"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
				"id":	'assetInventoryListGrid6',
                "alignment":    'center',
                "dataField":    'invDate',
                "caption":      lang["DATE_OF_INVENTORY"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
				"id":	'assetInventoryListGrid7',
                "alignment":    'center',
                "dataField":    'invRefDoc',
                "caption":      lang["AUTHORIZING_DOCUMENT_NUMBER"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
				"id":	'assetInventoryListGrid8',
                "alignment":    'center',
                "dataField":    'invRefDocDate',
                "caption":      lang["DATE_OF_AUTHORIZING_DOCUMENT"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
				"id":	'assetInventoryListGrid9',
                "alignment":    'center',
                "dataField":    'testStationNum',
                "caption":      lang["TEST_STATION_NUMBER"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
				"id":	'assetInventoryListGrid10',
                "alignment":    'center',
                "dataField":    'toolNumDesc',
                "caption":      lang["DESCRIPTION"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
				"id":	'assetInventoryListGrid11',
                "alignment":    'center',
                "dataField":    'location',
                "caption":      lang["STOCK_ROOM_LOCATION"],
                "allowEditing": false,
                "cssClass":     'readonly',
            }

        ];
        return columns;
    }

    getListGridColumnsSupplier(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'assetInventoryListGrid12',
                "alignment": 'center',
                "dataField": 'updatedRecord',
                "caption":   lang["UPDATED_RECORD"],
            },
            {
				"id":	'assetInventoryListGrid13',
                "alignment":    'center',
                "dataField":    'toolNum',
                "caption":      lang["ASSET_NUMBER"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
				"id":	'assetInventoryListGrid14',
                "alignment":    'center',
                "dataField":    'toolNumStatus',
                "caption":      lang["TOOL_STATUS"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
				"id":	'assetInventoryListGrid15',
                "alignment":    'center',
                "dataField":    'supplier',
                "caption":      lang["SUPPLIER"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
				"id":	'assetInventoryListGrid16',
                "alignment":    'center',
                "dataField":    'siteCode',
                "caption":      lang["SITE_CODE"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
				"id":	'assetInventoryListGrid17',
                "alignment":    'center',
                "dataField":    'VNumber',
                "caption":      lang["REQUESTING_EMPLOYEE"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
				"id":	'assetInventoryListGrid18',
                "alignment":    'center',
                "dataField":    'invDate',
                "caption":      lang["DATE_OF_INVENTORY"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
				"id":	'assetInventoryListGrid19',
                "alignment":    'center',
                "dataField":    'invRefDoc',
                "caption":      lang["AUTHORIZING_DOCUMENT_NUMBER"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
				"id":	'assetInventoryListGrid20',
                "alignment":    'center',
                "dataField":    'invRefDocDate',
                "caption":      lang["DATE_OF_AUTHORIZING_DOCUMENT"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
				"id":	'assetInventoryListGrid21',
                "alignment":    'center',
                "dataField":    'testStationNum',
                "caption":      lang["TEST_STATION_NUMBER"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
				"id":	'assetInventoryListGrid22',
                "alignment":    'center',
                "dataField":    'toolNumDesc',
                "caption":      lang["DESCRIPTION"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
				"id":	'assetInventoryListGrid23',
                "alignment":    'center',
                "dataField":    'location',
                "caption":      lang["STOCK_ROOM_LOCATION"],
                "allowEditing": false,
                "cssClass":     'readonly',
            }

        ];
        return columns;
    }

    getListGridColumnsNot(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'assetInventoryListGrid24',
                "alignment": 'center',
                "dataField": 'updatedRecord',
                "caption":   lang["UPDATED_RECORD"],
            },
            {
				"id":	'assetInventoryListGrid25',
                "alignment":    'center',
                "dataField":    'toolNum',
                "caption":      lang["ASSET_NUMBER"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
				"id":	'assetInventoryListGrid26',
                "alignment":    'center',
                "dataField":    'toolNumStatus',
                "caption":      lang["TOOL_STATUS"],
                "allowEditing": false,
                "cssClass":     'readonly',

            },
            {
				"id":	'assetInventoryListGrid27',
                "alignment":    'center',
                "dataField":    'invDate',
                "caption":      lang["DATE_OF_INVENTORY"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
				"id":	'assetInventoryListGrid28',
                "alignment":    'center',
                "dataField":    'invRefDoc',
                "caption":      lang["AUTHORIZING_DOCUMENT_NUMBER"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
				"id":	'assetInventoryListGrid29',
                "alignment":    'center',
                "dataField":    'invRefDocDate',
                "caption":      lang["DATE_OF_AUTHORIZING_DOCUMENT"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
				"id":	'assetInventoryListGrid30',
                "alignment":    'center',
                "dataField":    'testStationNum',
                "caption":      lang["TEST_STATION_NUMBER"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
				"id":	'assetInventoryListGrid31',
                "alignment":    'center',
                "dataField":    'toolNumDesc',
                "caption":      lang["DESCRIPTION"],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
				"id":	'assetInventoryListGrid32',
                "alignment":    'center',
                "dataField":    'location',
                "caption":      lang["STOCK_ROOM_LOCATION"],
                "allowEditing": false,
                "cssClass":     'readonly',
            }

        ];
        return columns;
    }
}
