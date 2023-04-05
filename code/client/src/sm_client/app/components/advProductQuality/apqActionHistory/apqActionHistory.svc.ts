import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ApqActionHistoryListRequestDTO } from "src/sm_client/app/common/dataservice/dto/apqActionHistoryListRequestDTO.model";
import { FindFormDepartmentListRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormDepartmentListRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { TipGridColumn } from "../../tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: "root"
})
export class ApqActionHistoryService {
    constructor(private angularDataService: AngularDataService) {
    }

    getApqActionHistoryList(params: ApqActionHistoryListRequestDTO) {
        return this.angularDataService.getApqActionHistoryList(params).pipe(map(result => result.body));
    }

    getDepartmentList(params: FindFormDepartmentListRequestDTO) {
        return this.angularDataService.getDepartmentList(params);
    }

    getMemo(params: MemoRequestDTO) {
        return this.angularDataService.getMemo(params).pipe(map(result => result.body));
    }

    getActionHistoryGridColumns(lang, departmentMap) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'beforeStat',
                "dataType":  'string',
                "caption":   lang.STATUS_BEFORE
            },
            {
                "alignment": 'center',
                "dataField": 'afterStat',
                "dataType":  'string',
                "caption":   lang.STATUS_AFTER
            },
            {
                "alignment":    'center',
                "dataField":    'afterResp',
                "dataType":     'string',
                "caption":      lang.AFTER_RESP,
                "cellTemplate": "actionByViewTemplate"
            },
            {
                "alignment":    'center',
                "dataField":    'afterDept',
                "dataType":     'string',
                "caption":      lang.AFTER_DEPT,
                "cellTemplate": "departmentViewTemplate",
                // (container, options) => {
                //     if (options.data.afterResp && options.data.afterDept) {
                //         let deptName = departmentMap.get(options.data.afterDept);
                //         if (deptName) {
                //             container.append($compile(`<span ng-attr-title="${deptName}">${options.data.afterDept}</span>`)($scope));
                //         } else {
                //             container.append(`${options.data.afterDept}`);
                //         }
                //     } else {
                //         container.append('-');
                //     }
                // }
            },
            {
                "alignment": 'center',
                "dataField": 'actionDate',
                "dataType":  'datetime',
                "caption":   lang.DATE_OF_ACTION
            },
            {
                "alignment": 'center',
                "dataField": 'prevActionDate',
                "dataType":  'datetime',
                "caption":   lang.DATE_OF_PREVIOUS_ACTION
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
                "caption":   lang.ACTION_DELAY_TIME
            },
            {
                "alignment":    'center',
                "dataField":    'actionBy',
                "dataType":     'string',
                "caption":      lang.ACTION_BY,
                "cellTemplate": "actionByViewTemplate"
                // (container, options) => {
                //     if (options.data.actionBy) {
                //         container.append(`${options.data.actionBy} `);
                //         container.append($compile(`<i class="glyphicon glyphicon-info-sign pull-right" ng-click="vm.drillDownInfo(${options.rowIndex}, 'actionBy')"></i>`)($scope));
                //     }
                // }
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "dataType":  'string',
                "caption":   lang.REVISION
            },
            {
                "alignment":          'center',
                "dataField":          'agingMtsn',
                "dataType":           'boolean',
                "caption":            lang.HAS_COMMENTS,
                "calculateCellValue": (data) => data.agingMtsn ? true : false
            }
        ];
        return columns;
    }
}