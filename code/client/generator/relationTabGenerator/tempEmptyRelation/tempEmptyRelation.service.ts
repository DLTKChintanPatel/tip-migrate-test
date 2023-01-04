// LINT_TAG 3570CE128B6B4D9733315BCA19857E4CB5B734BD80D64DD40F1705E74D664E2D
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { RelationTabServiceInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTabService.interface';

@Injectable({
    providedIn: 'root',
})
export class TempEmptyRelationService implements RelationTabServiceInterface {
    constructor(private angularDataService: AngularDataService) {
    }

    getRelationRecordList(params) {
        // Use appropriate api call
        return this.angularDataService.dummyApiCall(params)
            .pipe(map(response => response.body));
    }

    updateSaveRelationRecord(params) {
        // Use appropriate api call
        return this.angularDataService.dummyApiCall(params)
            .pipe(map(response => response.body));
    }

    deleteRelationRecord(params) {
        // Use appropriate api call
        return this.angularDataService.dummyApiCall(params)
            .pipe(map(response => response.body));
    }

    getGridColumns(lang) {
        // Populate with appropriate column configurations
        let columns: Array<TipGridColumn> = [
        ];
        return columns;
    }
}
