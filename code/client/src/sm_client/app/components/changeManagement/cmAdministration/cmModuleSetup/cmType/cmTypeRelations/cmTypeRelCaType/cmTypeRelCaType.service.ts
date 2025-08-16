// LINT_TAG 3570CE128B6B4D9733315BCA19857E4CB5B734BD80D64DD40F1705E74D664E2D
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../../../../common/dataservice/angularDataService.service';
import { CaTypeRequestDTO } from '../../../../../../../common/dataservice/dto/caTypeRequestDTO.model';
import { CmTypeCaTypeRelUpdateSaveRequestDTO } from '../../../../../../../common/dataservice/dto/cmTypeCaTypeRelUpdateSaveRequestDTO.model';
import { CmTypeRequestDTO } from '../../../../../../../common/dataservice/dto/cmTypeRequestDTO.model';
import { TipGridColumn } from '../../../../../../tipBasicComponents/grid/grid.types';
import { RelationTabServiceInterface } from '../../../../../../../interfaces/relationTabInterfaces/relationTabService.interface';

@Injectable({
    providedIn: 'root',
})
export class CmTypeRelCaTypeService implements RelationTabServiceInterface {
    constructor(public angularDataService: AngularDataService) { }

    getCaTypeList(params: CaTypeRequestDTO) {
        return this.angularDataService.getCaTypeCurrentList(params).pipe(map(response => response.body));
    }

    getRelationRecordList(params: CmTypeRequestDTO) {
        return this.angularDataService.getCmTypeToCaTypeList(params).pipe(map(response => response.body));
    }

    updateSaveRelationRecord(params: CmTypeCaTypeRelUpdateSaveRequestDTO) {
        return this.angularDataService.saveUpdateCmTypeToCaType(params).pipe(map(response => response.body));
    }

    deleteRelationRecord(params: CmTypeCaTypeRelUpdateSaveRequestDTO) {
        return this.angularDataService.deleteCmTypeToCaType(params).pipe(map(response => response.body));
    }

    getGridColumns(lang: Map<string, string>, caTypeLookUpData: string[]): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'caType',
                "caption":   lang['CA_TYPE'],
                "lookup":    {
                    "dataSource": caTypeLookUpData
                }
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "caption":      lang['DATE_REVISED'],
                "dataType":     'datetime',
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang['REVISED_BY'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang['BUSINESS_UNIT'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang['ORIGINATING_BUSINESS_UNIT'],
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }
}
