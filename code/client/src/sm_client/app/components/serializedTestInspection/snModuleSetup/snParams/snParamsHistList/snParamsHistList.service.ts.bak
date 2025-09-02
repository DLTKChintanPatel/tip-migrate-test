import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})
export class SnParamsHistListService {
    constructor (private angularDataService: AngularDataService) {
    }

    getSnParamsHistList () {
        return this.angularDataService.getSnParamsHistList( ).pipe(map(result => result.body));
    }

    getSnParamsListGridColumns ( lang: Map<string, string> ): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {            
                alignment: 'center',
                dataField: 'snsetupSn',
                caption: lang['REVISION']
            },
            {            
                alignment: 'center',
                dataField: 'revisionDate',
                dataType : 'date',
                caption: lang['DATE_REVISED']
            },
            {
                alignment: 'center',
                dataField: 'revisedBy',
                caption: lang['REVISED_BY']
            }
        ];
        return columns;
    }

}