// LINT_TAG 3570CE128B6B4D9733315BCA19857E4CB5B734BD80D64DD40F1705E74D664E2D
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DmTypeToCatRel } from 'src/sm_client/app/common/dataservice/domain/dmTypeToCatRel.model';
import { DmTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmTypeRequestDTO.model';
import { DmTypeToCatRelRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmTypeToCatRelRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { RelationTabServiceInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTabService.interface';

@Injectable({
    providedIn: 'root',
})
export class DmTypeCategoryRelationService implements RelationTabServiceInterface {
    constructor(private angularDataService: AngularDataService) {
    }

    getRelationRecordList(params: DmTypeRequestDTO) {
        return this.angularDataService.getDmTypeToCatRelList(params)
            .pipe(map(response => response.body));
    }

    updateSaveRelationRecord(params: DmTypeToCatRelRequestDTO) {
        return this.angularDataService.saveOrUpdateDmTypeToCatRel(params)
            .pipe(map(response => response.body));
    }

    deleteRelationRecord(params: DmTypeToCatRel) {
        return this.angularDataService.deleteDmTypeToCatRel(params)
            .pipe(map(response => response.body));
    }

    getGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment":        'center',
                "dataField":        'dmCategory',
                "allowEditing":     true,
                "caption":          lang["DM_CATEGORY_CODE"],
                "cellTemplate":     "categoryCodeViewTemplate",
                "editCellTemplate": "categoryCodeEditTemplate"
            },
            {
                "alignment":    'center',
                "dataField":    'categoryDesc',
                "allowEditing": false,
                "cssClass":     'readonly',
                "caption":      lang["DESCRIPTION"]
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "allowEditing": false,
                "caption":      lang["BUSINESS_UNIT"]
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang["ORIGINATING_BUSINESS_UNIT"],
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }
}
