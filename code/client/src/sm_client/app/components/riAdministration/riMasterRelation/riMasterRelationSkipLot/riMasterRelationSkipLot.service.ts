'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';
import { RiFirstRcptSkipLotSampleListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riFirstRcptSkipLotSampleListRequestDTO.model';
import { RiMasterSaveUpdateDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riMasterSaveUpdateDeleteRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
export class RiMasterRelationFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getRiSkipLotHistoryList(params: RiFirstRcptSkipLotSampleListRequestDTO) {
        return this.angularDataService.getRiSkipLotHistoryList(params)
          .pipe(map(response => response.body));
    }

    saveUpdateDeleteRiMasterRecord(params: RiMasterSaveUpdateDeleteRequestDTO) {
        return this.angularDataService.saveUpdateDeleteRiMasterRecord(params)
          .pipe(map(response => response.body));
    }

    getSkipLotAuditGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'riMasterRelationSkipLotGrid1',
                alignment: 'center',
                dataField: 'partRevision',
                caption: lang['PART_REVISION']
            },
            {
				"id":	'riMasterRelationSkipLotGrid2',
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang['REVISED_BY']
            },
            {
				"id":	'riMasterRelationSkipLotGrid3',
                alignment: 'center',
                dataField: 'dateModified',
                dataType : 'date',
                caption: lang['DATE_REVISED']
            },
            {
				"id":	'riMasterRelationSkipLotGrid4',
                alignment: 'center',
                dataField: 'useAsSkipLot',
                caption: lang['RECORD_USED_IN_SKIP_LOT']
            },
            {
				"id":	'riMasterRelationSkipLotGrid5',
                alignment: 'center',
                dataField: 'allowSkipLotTmpl',
                caption: lang['ALLOW_AUTOMATIC_UPDATES_FROM_SKIP_LOT_TEMPLATE']
            },
            {
				"id":	'riMasterRelationSkipLotGrid6',
                alignment: 'center',
                dataField: 'lotsSkipped',
                caption: lang['LOTS_SKIPPED']
            },
            {
				"id":	'riMasterRelationSkipLotGrid7',
                alignment: 'center',
                dataField: 'skipFrequency',
                caption: lang['SKIP_LOTS']
            },
            {
				"id":	'riMasterRelationSkipLotGrid8',
                alignment: 'center',
                dataField: 'overrideDays',
                caption: lang['OVERRIDE_NUMBER_OF_DAYS']
            },
            {
				"id":	'riMasterRelationSkipLotGrid9',
                alignment: 'center',
                dataField: 'qualLotsReq',
                caption: lang['QUALIFYING_LOTS_REQUESTED'],

            },
            {
				"id":	'riMasterRelationSkipLotGrid10',
                alignment: 'center',
                dataField: 'qualLotsCompl',
                caption: lang['QUALIFICATION_LOTS'],

            },
            {
				"id":	'riMasterRelationSkipLotGrid11',
                alignment: 'center',
                dataField: 'lastSkipDate',
                dataType: "date",
                caption: lang['DATE_LAST_SKIPPED'],
    
            },
            {
				"id":	'riMasterRelationSkipLotGrid12',
                alignment: 'center',
                dataField: 'lastSkipSn',
                caption: lang['LAST_SN_SKIPPED'],
            },
            {            
				"id":	'riMasterRelationSkipLotGrid13',
                alignment: 'center',
                dataField: 'lastInspection',
                dataType: "date",
                caption: lang['DATE_LAST_INSPECTED']
            },
            {            
				"id":	'riMasterRelationSkipLotGrid14',
                alignment: 'center',
                dataField: 'skipChngReason',
                caption: lang['REASON_CHANGED']
            }
        ]
        return columns;
    }
}

