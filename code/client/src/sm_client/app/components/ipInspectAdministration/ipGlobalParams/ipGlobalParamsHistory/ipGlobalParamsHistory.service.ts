import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root'
})
export class IpGlobalParamsHistoryService {

    constructor(private angularDataService: AngularDataService) {};

    getIpGlobalParamsHistoryList(params: BaseRequestDTO) {
        return this.angularDataService.getIpGlobalParamsHistoryList(params).pipe(
            map(response => response.body)
        );
    }

    getIpSetupHistoryListGridColumns(lang) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'ipsetupSn',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'revisionDate',
                "caption":   lang.DATE_MODIFIED,
                "dataType":  'datetime'
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY
            },
        ];

        return columns;
    }
}