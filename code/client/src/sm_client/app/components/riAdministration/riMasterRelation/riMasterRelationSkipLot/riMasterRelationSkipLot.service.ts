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
                alignment: 'center',
                dataField: 'partRevision',
                caption: lang['PART_REVISION']
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang['REVISED_BY']
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                dataType : 'date',
                caption: lang['DATE_REVISED']
            },
            {
                alignment: 'center',
                dataField: 'useAsSkipLot',
                caption: lang['RECORD_USED_IN_SKIP_LOT']
            },
            {
                alignment: 'center',
                dataField: 'allowSkipLotTmpl',
                caption: lang['ALLOW_AUTOMATIC_UPDATES_FROM_SKIP_LOT_TEMPLATE']
            },
            {
                alignment: 'center',
                dataField: 'lotsSkipped',
                caption: lang['LOTS_SKIPPED']
            },
            {
                alignment: 'center',
                dataField: 'skipFrequency',
                caption: lang['SKIP_LOTS']
            },
            {
                alignment: 'center',
                dataField: 'overrideDays',
                caption: lang['OVERRIDE_NUMBER_OF_DAYS']
            },
            {
                alignment: 'center',
                dataField: 'qualLotsReq',
                caption: lang['QUALIFYING_LOTS_REQUESTED'],

            },
            {
                alignment: 'center',
                dataField: 'qualLotsCompl',
                caption: lang['QUALIFICATION_LOTS'],

            },
            {
                alignment: 'center',
                dataField: 'lastSkipDate',
                dataType: "date",
                caption: lang['DATE_LAST_SKIPPED'],
    
            },
            {
                alignment: 'center',
                dataField: 'lastSkipSn',
                caption: lang['LAST_SN_SKIPPED'],
            },
            {            
                alignment: 'center',
                dataField: 'lastInspection',
                dataType: "date",
                caption: lang['DATE_LAST_INSPECTED']
            },
            {            
                alignment: 'center',
                dataField: 'skipChngReason',
                caption: lang['REASON_CHANGED']
            }
        ]
        return columns;
    }
}

