import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { FindFormDepartmentListRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormDepartmentListRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { TipGridColumn } from "../../tipBasicComponents/grid/grid.types";
import { FmeActionHistoryListRequestDTO } from "src/sm_client/app/common/dataservice/dto/fmeActionHistoryListRequestDTO.model";

@Injectable({
    providedIn: "root"
})
export class FmeActionHistoryService {
    constructor(private angularDataService: AngularDataService) {
    }

    getFmeActionHistoryList(params: FmeActionHistoryListRequestDTO) {
        return this.angularDataService.getFmeActionHistoryList(params).pipe(map(result => result.body));
    }

    getDepartmentList(params: FindFormDepartmentListRequestDTO) {
        return this.angularDataService.getDepartmentList(params);
    }

    getMemo(params: MemoRequestDTO) {
        return this.angularDataService.getMemo(params).pipe(map(result => result.body));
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
                "cellTemplate": "actionByViewTemplate"
            },
            {
                "alignment":    'center',
                "dataField":    'afterDept',
                "dataType":     'string',
                "caption":      lang['AFTER_DEPT'],
                "cellTemplate": "departmentViewTemplate"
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
                "caption":   lang['ACTION_DELAY_TIME']
            },
            {
                "alignment":    'center',
                "dataField":    'actionBy',
                "dataType":     'string',
                "caption":      lang['ACTION_BY'],
                "cellTemplate": "actionByViewTemplate"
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