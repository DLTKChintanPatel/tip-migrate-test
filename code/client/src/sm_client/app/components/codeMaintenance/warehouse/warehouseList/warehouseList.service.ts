import { map } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';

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
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang['BUSINESS_UNIT']
            },
            {
                alignment: 'center',
                dataField: 'warehouse',
                caption: lang['WAREHOUSE']
            },
            {
                alignment: 'center',
                dataField: 'location',
                caption: lang['LOCATION_CODE']
            },
            {
                alignment: 'center',
                dataField: 'country',
                caption: lang['COUNTRY']
            },
            {
                alignment: 'center',
                dataField: 'reqBaanAutomation',
                caption: lang['AUTOMATE_INSPECTION_FOR_CERTIFIED_AND_SOURCE_INSPECTED_RECEIVERS']
            },
            {
                alignment: 'center',
                dataField: 'autoCompleteReceiver',
                caption: lang['AUTOMATICALLY_COMPLETE_ALL_RECEIVERS_ASSOCIATED_WITH_THIS_WAREHOUSE']
            },
            {
                alignment: 'center',
                dataField: 'locationAccept',
                caption: lang['ACCEPT_LOCATION_CODE']
            },
            {
                alignment: 'center',
                dataField: 'locationReject',
                caption: lang['REJECT_RTV_LOCATION_CODE']
            },
            {
                alignment: 'center',
                dataField: 'locationMrb',
                caption: lang['MRB_LOCATION_CODE']
            },
            {
                alignment: 'center',
                dataField: 'locationScrap',
                caption: lang['SCRAP_LOCATION_CODE']
            },
            {
                alignment: 'center',
                dataField: 'locationDit',
                caption: lang['DIT_LOCATION_CODE']
            },
            {
                alignment: 'center',
                dataField: 'locationAcceptBin',
                caption: lang['ACCEPT_BIN_LOCATION']
            },
            {
                alignment: 'center',
                dataField: 'locationRejectBin',
                caption: lang['REJECT_RTV_BIN_LOCATION']
            },
            {
                alignment: 'center',
                dataField: 'locationMrbBin',
                caption: lang['MRB_BIN_LOCATION']
            },
            {
                alignment: 'center',
                dataField: 'locationScrapBin',
                caption: lang['SCRAP_BIN_LOCATION']
            },
            {
                alignment: 'center',
                dataField: 'locationDitBin',
                caption: lang['DIT_BIN_LOCATION']
            },
            {
                alignment: 'center',
                dataField: 'reasonCdScrap',
                caption: lang['SCRAP_REASON_CODE']
            },
            {
                alignment: 'center',
                dataField: 'reasonCdReject',
                caption: lang['REJECT_RTV_REASON_CODE']
            },
            {
                alignment: 'center',
                dataField: 'reasonCdDestroy',
                caption: lang['DIT_REASON_CODE']
            },

        ]
        return columns;
    }
}