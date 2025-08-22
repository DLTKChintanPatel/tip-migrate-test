// LINT_TAG 7B78E0D6A5F461F3B7735813423C8FEEACA47C1348288B1111A9045590EEE2C
'use strinct';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ChActionHistoryResponseDTO } from 'src/sm_client/app/common/dataservice/dto/chActionHistoryResponseDTO.model';
import { ChBaseDTO } from 'src/sm_client/app/common/dataservice/dto/chBaseDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { MemoResponseDTO } from 'src/sm_client/app/common/dataservice/dto/memoResponseDTO.model';
import { dateToFrmtDateDetailed } from 'src/sm_client/app/utils/dateUtils';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class ChActionHistoryService {
    constructor(private angularDataService: AngularDataService) {

    }
    getActionHistoryList(request: ChBaseDTO): Observable<ChActionHistoryResponseDTO> {
        return this.angularDataService.getChActionHistoryList(request)
            .pipe(map(response => response.body));
    }

    getActionHistoryGridColumns(lang: Map<string, string>): Array<TipGridColumn> {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'chActionHistoryGrid1',
                "alignment": 'center',
                "dataField": 'beforeStat',
                "dataType":  'string',
                "caption":   lang['STATUS_BEFORE']
            },
            {
				"id":	'chActionHistoryGrid2',
                "alignment": 'center',
                "dataField": 'afterStat',
                "dataType":  'string',
                "caption":   lang['STATUS_AFTER']
            },
            {
				"id":	'chActionHistoryGrid3',
                "alignment": 'center',
                "dataField": 'afterResp',
                "dataType":  'string',
                "caption":   lang['AFTER_RESP'],
                "cellTemplate": "afterRespDrillDown"
            },
            {
				"id":	'chActionHistoryGrid4',
                "alignment": 'center',
                "dataField": 'afterDept',
                "dataType":  'string',
                "caption":   lang['AFTER_DEPT'],
                "cellTemplate": "afterDeptDrillDown"
            },
            {
				"id":	'chActionHistoryGrid5',
                "alignment":          'center',
                "dataField":          'actionDate',
                "dataType":           'string',
                "caption":            lang['DATE_OF_ACTION'],
                "calculateCellValue": function (data) {
                    let cellvalue = data.actionDate ? dateToFrmtDateDetailed(data.actionDate) : "";
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'prevActionDate',
                "caption":            lang['DATE_OF_PREVIOUS_ACTION'],
                "dataType":           'string',
                "calculateCellValue": function (data) {
                    let cellvalue = data.prevActionDate ? dateToFrmtDateDetailed(data.prevActionDate) : "";
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'delayMin',
                "caption":            lang['ACTION_DELAY_TIME'],
                "dataType":           'string',
                "calculateCellValue": function (data) {
                    let days =  Math.trunc(((data.delayMin) ? (data.delayMin / 24 / 60) : 0));
                    let hrs =  Math.trunc(((data.delayMin) ? (data.delayMin / 60 % 24) : 0));
                    let mins = Math.trunc(((data.delayMin) ? (data.delayMin % 60) : 0));
                    let dayCount = days ? (days + ' days, ') : null;
                    let hrsMins = hrs + ' hrs, ' + mins + ' min';
                    let cellVal = dayCount ? (dayCount + hrsMins) : hrsMins;
                    return cellVal;
                },
            },
            {
                "alignment":    'center',
                "dataField":    'actionBy',
                "caption":      lang['ACTION_BY'],
                "dataType":     'string',
                "cellTemplate": "actionByDrillDown"
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "dataType":  'number',
                "caption":   lang['REVISION']
            },
            {
                "alignment":          'center',
                "dataField":          'agingMtsn',
                "caption":            lang['HAS_COMMENTS'],
                "dataType":           'string',
                "calculateCellValue": function (data) {
                    let cellvalue = data.agingMtsn ? 'X' : '';
                    return cellvalue;
                },
            }
        ];
        return columns;
    }

    getComments(params: MemoRequestDTO): Observable<MemoResponseDTO> {
        //Needs
        //businessUnit
        //moduleType
        //rStatus
        //mtsn
        params.moduleType = "CH";
        params.rStatus = "A";
        return this.angularDataService.getMemo(params)
            .pipe(map(response => response.body));
    }

}
