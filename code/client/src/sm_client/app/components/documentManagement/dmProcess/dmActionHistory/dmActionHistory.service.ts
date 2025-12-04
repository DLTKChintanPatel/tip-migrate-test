import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { DmDocumentManagementRequestDTO } from "src/sm_client/app/common/dataservice/dto/dmDocumentManagementRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { map } from "rxjs/operators";

@Injectable({
    providedIn: "root"
})
export class DmActionHistoryService {
    constructor(private angularDataService: AngularDataService) {
    }
    
    getDmDocumentActionList(params: DmDocumentManagementRequestDTO) {
        return this.angularDataService.getDmDocumentActionList(params).pipe(map(result => result.body));
    }
    
    getComments(params: MemoRequestDTO) {
        return this.angularDataService.getMemo(params).pipe(map(result => result.body));
    }

    getActionHistoryGridColumns(lang): TipGridColumn[] {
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
                "alignment": 'center',
                "dataField": 'afterResp',
                "dataType":  'string',
                "caption":   lang.AFTER_RESP,
                "cellTemplate": "afterRespViewTemplate"
            },
            {
                "alignment": 'center',
                "dataField": 'afterDept',
                "dataType":  'string',
                "caption":   lang.AFTER_DEPT,
                "cellTemplate": "departmentViewTemplate",
            },
            {
                "alignment": 'center',
                "dataField": 'actionDate',
                "caption":   lang.DATE_OF_ACTION
            },
            {
                "alignment":          'center',
                "dataField":          'delayMin',
                "caption":            lang.ACTION_DELAY_TIME,
                "dataType":           'string',
                "calculateCellValue":  (data) => {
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
                "alignment": 'center',
                "dataField": 'actionBy',
                "dataType":  'string',
                "caption":   lang.ACTION_BY,
                "cellTemplate": "actionByViewTemplate"
            },
            {
                "alignment": 'center',
                "dataField": 'docRev',
                "dataType":  'string',
                "caption":   lang.DM_REVISION
            },
            {
                "alignment":          'center',
                "dataField":          'agingMtsn',
                "dataType":           'string',
                "caption":            lang.HAS_COMMENTS,
                "calculateCellValue": (data) => {
                    let cellvalue = data.agingMtsn ? 'X' : '';
                    return cellvalue;
                },
            }
        ];
        return columns;
    }

}
