import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { Get5WhyPopupRequestDTO } from "src/sm_client/app/common/dataservice/dto/get5WhyPopupRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})
export class AuditTrailService {
    constructor(public angularDataService: AngularDataService) {

    }

    get5WhyPopupDataforAudit(params: Get5WhyPopupRequestDTO) {
        return this.angularDataService.get5WhyPopupDataforAudit(params).pipe(map(response => response.body));
    }

    getAuditTrailGridColumns(lang: Map<string, string>): Array<TipGridColumn> {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'revision',
                alignment: 'center',
                dataField: 'revision',
                caption: lang['REVISION']
            },
            {
				"id":	'dateModified',
                alignment: 'center',
                dataField: 'dateModified',
                caption: lang['DATE_REVISED']
            },
            {
				"id":	'whoModified',
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang['REVISED_BY'],
                
            }
        ]
        return columns;
    }
}