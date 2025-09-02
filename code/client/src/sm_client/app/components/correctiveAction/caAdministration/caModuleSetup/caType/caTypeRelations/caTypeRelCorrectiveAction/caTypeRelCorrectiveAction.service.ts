'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { RelationTabServiceInterface } from '../../../../../../../interfaces/relationTabInterfaces/relationTabService.interface';

@Injectable({
    providedIn: 'root',
})

export class CaTypeRelCorrectiveActionService implements RelationTabServiceInterface {
    constructor(private angularDataService: AngularDataService) {
    }

    getRelationRecordList(params) {
        return this.angularDataService.getCaTypeCorrectCdRelList(params);
            .pipe(map(response => response.body));
    }

    updateSaveRelationRecord(params) {
        return this.angularDataService.updateSaveCaTypeCorrectCdRelRecord(params);
            .pipe(map(response => response.body));
    }

    deleteRelationRecord(params) {
        return this.angularDataService.deleteCaTypeCorrectCdRelRecord(params);
            .pipe(map(response => response.body));
    }

    getGridColumns(lang) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'caTypeRelCorrectiveActionGrid1',
                alignment: 'center',
                dataField: 'correctCode',
                caption: lang.CORRECTIVE_ACTION_CODE,
                cellTemplate: "correctCodeViewTemplate",
                editCellTemplate: "correctCodeEditTemplate"
            },
            {
				"id":	'caTypeRelCorrectiveActionGrid2',
                alignment: 'center',
                dataField: 'correctLongDesc',
                caption: lang.DESCRIPTION,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
				"id":	'caTypeRelCorrectiveActionGrid3',
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption: lang.ORIGINATING_BUSINESS_UNIT,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
				"id":	'caTypeRelCorrectiveActionGrid4',
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }

}
