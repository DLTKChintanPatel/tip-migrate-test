// LINT_TAG F59987434C3A95BD517E7BF5AFB53C7120764FD4755585A0C99B68E8118DD979
'use strict';

import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})
export class SpcPastResultsService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getCaTypesListForSpc(params) {
        return this.angularDataService.getCaTypesListForSpc(params).pipe(map(response => response.body ));
    }

    saveCaIdentification(params) {
        return this.angularDataService.saveCaIdentification(params).pipe(map(response => response.body ));
    }

    getCaRecord(params) {
        return this.angularDataService.getCaRecord(params).pipe(map(response => response.body ));
    }

    getCaPwAdmin(params) {
        return this.angularDataService.getCaPwAdmin(params).pipe(map(response => response.body ));
    }

    getCaTypeListGridColumns ( lang : Map<string, string>) {
        let columns: Array<TipGridColumn>  = [
            {
				"id":	'spcPastResultsGrid1',
                "alignment": 'center',
                "dataField": 'type',
                "caption":   lang["CA_TYPE"]
            },
            {
				"id":	'spcPastResultsGrid2',
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang["CA_TYPE_DESCRIPTION"]
            }
        ];
        return columns;
    }

}

