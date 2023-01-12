'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from '../../../../../../tipBasicComponents/grid/grid.types';
import { RelationTabServiceInterface } from '../../../../../../../interfaces/relationTabInterfaces/relationTabService.interface';

@Injectable({
    providedIn: 'root',
})

export class CaTypeRelCategoryCodeService implements RelationTabServiceInterface {
    constructor(private angularDataService: AngularDataService) {
    }

    getRelationRecordList(params) {
        return this.angularDataService.getCaTypeCategoryCdRelList(params)
            .pipe(map(response => response.body));
    }

    updateSaveRelationRecord(params) {
        return this.angularDataService.updateSaveCaTypeCategoryCdRelRecord(params)
            .pipe(map(response => response.body));
    }

    deleteRelationRecord(params) {
        return this.angularDataService.deleteCaTypeCategoryCdRelRecord(params)
            .pipe(map(response => response.body));
    }

    getGridColumns(lang) {
        let columns: Array<TipGridColumn> = [
            {
                alignment: 'center',
                dataField: 'caCategory',
                caption: lang.CATEGORY_CODE,
                cellTemplate: "caCategoryViewTemplate",
                editCellTemplate: "caCategoryEditTemplate",
                validationRules: [
                    {
                        "type": "required",
                        "message": lang.ENTER_VALID_LOGIN_ID
                    },
                ]
            },
            {
                alignment: 'center',
                dataField: 'categoryDesc',
                caption: lang.DESCRIPTION,
                allowEditing: false,
                cssClass: 'readonly'
            },
            {
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption: lang.ORIGINATING_BUSINESS_UNIT,
                allowEditing: false,
                cssClass: 'readonly'
            },
            {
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
