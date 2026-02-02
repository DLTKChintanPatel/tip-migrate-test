import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { CaActionHistoryRequestDTO } from "src/sm_client/app/common/dataservice/dto/caActionHistoryRequestDTO.model";
import { CaRequestDTO } from "src/sm_client/app/common/dataservice/dto/caRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: "root"
})
export class CaActionHistoryService {
    constructor(private angularDataService: AngularDataService) {
    }

    getActionHistoryList(request: CaRequestDTO) {
        return this.angularDataService.getCaActionHistoryList(request).pipe(map(result => result.body));
    }

    updateActionHistory(request: CaActionHistoryRequestDTO) {
        return this.angularDataService.updateCaActionHistory(request).pipe(map(result => result.body));
    }

    getActionHistoryGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'beforeStat',
                "caption":   lang["STATUS_BEFORE"]
            },
            {
                "alignment": 'center',
                "dataField": 'afterStat',
                "caption":   lang["STATUS_AFTER"]
            },
            {
                "alignment": 'center',
                "dataField": 'afterResp',
                "caption":   lang["AFTER_RESP"],
                "cellTemplate": "afterRespDrillDown"
            },
            {
                "alignment": 'center',
                "dataField": 'afterDept',
                "caption":   lang["AFTER_DEPT"],
                "cellTemplate": "afterDeptDrillDown"
            },
            {
                "alignment": 'center',
                "dataField": 'actionDate',
                "dataType":  'datetime',
                "caption":   lang["DATE_OF_ACTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'prevActionDate',
                "dataType":  'datetime',
                "caption":   lang["DATE_OF_PREVIOUS_ACTION"]
            },
            {
                "alignment":          'center',
                "dataField":          'delayMin',
                "calculateCellValue": (data) => {
                    let days =  Math.trunc(((data.delayMin) ? (data.delayMin / 24 / 60) : 0));
                    let hrs =  Math.trunc(((data.delayMin) ? (data.delayMin / 60 % 24) : 0));
                    let mins = Math.trunc(((data.delayMin) ? (data.delayMin % 60) : 0));
                    let dayCount = days ? (days + ' days, ') : null;
                    let hrsMins = hrs + ' hrs, ' + mins + ' min';
                    let cellVal = dayCount ? (dayCount + hrsMins) : hrsMins;
                    return cellVal;
                },
                "caption": lang["ACTION_DELAY_TIME"]
            },
            {
                "alignment":    'center',
                "dataField":    'actionBy',
                "caption":      lang["ACTION_BY"],
                "cellTemplate": "actionByDrillDown"
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang["REVISION"],
                "width": 100,
                // FIX for Bug 2577201: Make revision column prominent to distinguish between revisions
                "cssClass": 'revision-column'
            },
            {
                "alignment":          'center',
                "dataField":          'agingMtsn',
                "caption":            lang["HAS_COMMENTS"],
                "calculateCellValue": (data) => {
                    let cellvalue = data.agingMtsn ? 'X' : '';
                    return cellvalue;
                },
            }
        ];
        return columns;
    }
}
