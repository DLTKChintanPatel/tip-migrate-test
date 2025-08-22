'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { Observable } from 'rxjs';
import { RskActionHistoryListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rskActionHistoryListRequestDTO.model';
import { RskActionHistoryListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/rskActionHistoryListResponseDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { MemoResponseDTO } from 'src/sm_client/app/common/dataservice/dto/memoResponseDTO.model';
import { FindFormDepartmentListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormDepartmentListRequestDTO.model';
import { FindFormDepartmentListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/findFormDepartmentListResponseDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class RskActionHistoryService {
    constructor(public angularDataService: AngularDataService) {}

    getRskActionHistoryList(params: RskActionHistoryListRequestDTO): Observable<RskActionHistoryListResponseDTO> {
        return this.angularDataService.getRskActionHistoryList(params).pipe(map(response => response.body));
    }

    getDepartmentList(params: FindFormDepartmentListRequestDTO): Observable<FindFormDepartmentListResponseDTO> {
        return this.angularDataService.getDepartmentList(params);
    }

    getMemo(params: MemoRequestDTO): Observable<MemoResponseDTO> {
        return this.angularDataService.getMemo(params).pipe(map(response => response.body));
    }

    getActionHistoryGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'beforeStat',
                "dataType":  'string',
                "caption":   lang['STATUS_BEFORE']
            },
            {
                "alignment": 'center',
                "dataField": 'afterStat',
                "dataType":  'string',
                "caption":   lang['STATUS_AFTER']
            },
            {
                "alignment":    'center',
                "dataField":    'afterResp',
                "dataType":     'string',
                "caption":      lang['AFTER_RESP'],
                "cellTemplate": 'afterRespViewTemplate'
            },
            {
                "alignment":    'center',
                "dataField":    'afterDept',
                "dataType":     'string',
                "caption":      lang['AFTER_DEPT'],
                "cellTemplate": 'departmentViewTemplate'
            },
            {
                "alignment": 'center',
                "dataField": 'actionDate',
                "dataType":  'datetime',
                "caption":   lang['DATE_OF_ACTION']
            },
            {
                "alignment": 'center',
                "dataField": 'prevActionDate',
                "dataType":  'datetime',
                "caption":   lang['DATE_OF_PREVIOUS_ACTION']
            },
            {
                "alignment": 'center',
                "dataField": 'delayMin',
                "dataType":  'string',
                "calculateCellValue": (data) => {
                    let days =  Math.trunc(((data.delayMin) ? (data.delayMin / 24 / 60) : 0));
                    let hrs =  Math.trunc(((data.delayMin) ? (data.delayMin / 60 % 24) : 0));
                    let mins = Math.trunc(((data.delayMin) ? (data.delayMin % 60) : 0));
                    let dayCount = days ? (days + ' days, ') : null;
                    let hrsMins = hrs + ' hrs, ' + mins + ' min';
                    let cellVal = dayCount ? (dayCount + hrsMins) : hrsMins;
                    return cellVal;
                },
                "caption":   lang['ACTION_DELAY_TIME']
            },
            {
                "alignment":    'center',
                "dataField":    'actionBy',
                "dataType":     'string',
                "caption":      lang['ACTION_BY'],
                "cellTemplate": 'actionByViewTemplate'
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "dataType":  'string',
                "caption":   lang['REVISION']
            },
            {
                "alignment":          'center',
                "dataField":          'agingMtsn',
                "dataType":           'boolean',
                "caption":            lang['HAS_COMMENTS'],
                "calculateCellValue": (data) => data.agingMtsn ? true : false
            }
        ];
        return columns;
    }
}