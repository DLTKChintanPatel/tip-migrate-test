import { map } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})

export class WarehouseListService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'warehouseListGrid1',
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang['BUSINESS_UNIT']
            },
            {
				"id":	'warehouseListGrid2',
                alignment: 'center',
                dataField: 'warehouse',
                caption: lang['WAREHOUSE']
            },
            {
				"id":	'warehouseListGrid3',
                alignment: 'center',
                dataField: 'location',
                caption: lang['LOCATION_CODE']
            },
            {
				"id":	'warehouseListGrid4',
                alignment: 'center',
                dataField: 'country',
                caption: lang['COUNTRY']
            },
            {
				"id":	'warehouseListGrid5',
                alignment: 'center',
                dataField: 'reqBaanAutomation',
                caption: lang['AUTOMATE_INSPECTION_FOR_CERTIFIED_AND_SOURCE_INSPECTED_RECEIVERS']
            },
            {
				"id":	'warehouseListGrid6',
                alignment: 'center',
                dataField: 'autoCompleteReceiver',
                caption: lang['AUTOMATICALLY_COMPLETE_ALL_RECEIVERS_ASSOCIATED_WITH_THIS_WAREHOUSE']
            },
            {
				"id":	'warehouseListGrid7',
                alignment: 'center',
                dataField: 'locationAccept',
                caption: lang['ACCEPT_LOCATION_CODE']
            },
            {
				"id":	'warehouseListGrid8',
                alignment: 'center',
                dataField: 'locationReject',
                caption: lang['REJECT_RTV_LOCATION_CODE']
            },
            {
				"id":	'warehouseListGrid9',
                alignment: 'center',
                dataField: 'locationMrb',
                caption: lang['MRB_LOCATION_CODE']
            },
            {
				"id":	'warehouseListGrid10',
                alignment: 'center',
                dataField: 'locationScrap',
                caption: lang['SCRAP_LOCATION_CODE']
            },
            {
				"id":	'warehouseListGrid11',
                alignment: 'center',
                dataField: 'locationDit',
                caption: lang['DIT_LOCATION_CODE']
            },
            {
				"id":	'warehouseListGrid12',
                alignment: 'center',
                dataField: 'locationAcceptBin',
                caption: lang['ACCEPT_BIN_LOCATION']
            },
            {
				"id":	'warehouseListGrid13',
                alignment: 'center',
                dataField: 'locationRejectBin',
                caption: lang['REJECT_RTV_BIN_LOCATION']
            },
            {
				"id":	'warehouseListGrid14',
                alignment: 'center',
                dataField: 'locationMrbBin',
                caption: lang['MRB_BIN_LOCATION']
            },
            {
				"id":	'warehouseListGrid15',
                alignment: 'center',
                dataField: 'locationScrapBin',
                caption: lang['SCRAP_BIN_LOCATION']
            },
            {
				"id":	'warehouseListGrid16',
                alignment: 'center',
                dataField: 'locationDitBin',
                caption: lang['DIT_BIN_LOCATION']
            },
            {
				"id":	'warehouseListGrid17',
                alignment: 'center',
                dataField: 'reasonCdScrap',
                caption: lang['SCRAP_REASON_CODE']
            },
            {
				"id":	'warehouseListGrid18',
                alignment: 'center',
                dataField: 'reasonCdReject',
                caption: lang['REJECT_RTV_REASON_CODE']
            },
            {
				"id":	'warehouseListGrid19',
                alignment: 'center',
                dataField: 'reasonCdDestroy',
                caption: lang['DIT_REASON_CODE']
            },

        ]
        return columns;
    }
}