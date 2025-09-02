'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { RelationTabServiceInterface } from '../../../../../../../interfaces/relationTabInterfaces/relationTabService.interface';

@Injectable({
    providedIn: 'root',
})

export class CaTypeRelStandardTextService implements RelationTabServiceInterface {
    constructor(private angularDataService: AngularDataService) {
    }

    getRelationRecordList(params) {
        return this.angularDataService.getCaTypeStdLnRelList(params);
            .pipe(map(response => response.body));
    }

    updateSaveRelationRecord(params) {
        return this.angularDataService.updateSaveCaTypeStdLnRelRecord(params);
            .pipe(map(response => response.body));
    }

    deleteRelationRecord(params) {
        return this.angularDataService.deleteCaTypeStdLnRelRecord(params);
            .pipe(map(response => response.body));
    }

    getGridColumns(lang) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'caTypeRelStandardTextGrid1',
                "alignment": 'center',
                "dataField": 'messagenum',
                "caption":   lang.STANDARD_TEXT,
                "cellTemplate": "standardTextViewTemplate",
                "editCellTemplate": "standardTextEditTemplate",
            },
            {
				"id":	'caTypeRelStandardTextGrid2',
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'caTypeRelStandardTextGrid3',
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
