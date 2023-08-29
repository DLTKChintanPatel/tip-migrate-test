'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { RiSampleLevelListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riSampleLevelListRequestDTO.model';
import { RiSampleLevelSaveUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riSampleLevelSaveUpdateRequestDTO.model';
import { RiFirstRcptSkipLotSampleListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riFirstRcptSkipLotSampleListRequestDTO.model';
import { RiMasterSaveUpdateDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riMasterSaveUpdateDeleteRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
export class RiMasterRelationSamplingService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getRiSampleLevelListForRiMaster(params: RiSampleLevelListRequestDTO) {
        return this.angularDataService.getRiSampleLevelListForRiMaster(params).pipe(
            map(response => response.body)
        );
    }

    getAutoLevelsList() {
        return this.angularDataService.getAutoLevelsList().pipe(
            map(response => response.body)
        );
    }

    saveUpdateRiSampleLevelList(params: RiSampleLevelSaveUpdateRequestDTO) {
        return this.angularDataService.saveUpdateRiSampleLevelList(params).pipe(
            map(response => response.body)
        );
    }

    saveUpdateDeleteRiMasterRecord(params: RiMasterSaveUpdateDeleteRequestDTO) {
        return this.angularDataService.saveUpdateDeleteRiMasterRecord(params)
          .pipe(map(response => response.body));
    }

    getRiSampleLevelHistoryList(params: RiFirstRcptSkipLotSampleListRequestDTO) {
        return this.angularDataService.getRiSampleLevelHistoryList(params).pipe(
            map(response => response.body)
        );
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'riMasterRelationSamplingGrid1',
                alignment: 'center',
                dataField: 'planCode',
                caption: lang['SAMPLE_METHOD']
            },
            {
				"id":	'riMasterRelationSamplingGrid2',
                alignment: 'center',
                dataField: 'useAsSamp',
                caption: lang['RECORD_USED_IN_SAMPLING'],
                allowEditing: true
            },
            {
				"id":	'riMasterRelationSamplingGrid3',
                alignment: 'center',
                dataField: 'currLevel',
                caption: lang['CURRENT_LEVEL'],
                allowEditing: true

            },
            {
				"id":	'riMasterRelationSamplingGrid4',
                alignment: 'center',
                dataField: 'changeDirection',
                caption: lang['CHANGE_DIRECTION'],
                allowEditing: false
            },
            {
				"id":	'riMasterRelationSamplingGrid5',
                alignment: 'center',
                dataField: 'prevLevel',
                caption: lang['PREVISOUS_LEVEL'],
                allowEditing: false
            },
            {
				"id":	'riMasterRelationSamplingGrid6',
                alignment: 'center',
                dataField: 'changeId',
                caption: lang['REVISED_BY'],
                allowEditing: false
            },
            {
				"id":	'riMasterRelationSamplingGrid7',
                alignment: 'center',
                dataField: 'changeDate',
                caption: lang['DATE_REVISED'],
                dataType: "date",
                allowEditing: false
            },
            {
				"id":	'riMasterRelationSamplingGrid8',
                alignment: 'center',
                dataField: 'changeReason',
                caption: lang['REASON_CHANGED'],
                allowEditing: true

            },
            {
				"id":	'riMasterRelationSamplingGrid9',
                alignment: 'center',
                dataField: 'currLvlRev',
                caption: lang['CURRENT_LEVEL_REVISION'],
                allowEditing: false
            },
            {
				"id":	'riMasterRelationSamplingGrid10',
                alignment: 'center',
                dataField: 'discontinue',
                caption: lang['DISCONTINUE'],
                allowEditing: true
            }
        ];
        return columns;
    }
}

