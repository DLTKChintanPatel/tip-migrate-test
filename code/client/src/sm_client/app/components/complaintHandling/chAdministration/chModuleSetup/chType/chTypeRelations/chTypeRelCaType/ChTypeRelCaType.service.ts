// LINT_TAG 3570CE128B6B4D9733315BCA19857E4CB5B734BD80D64DD40F1705E74D664E2D
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../../../../common/dataservice/angularDataService.service';
import { ChTypeToCaTypeListRequestDTO } from '../../../../../../../common/dataservice/dto/chTypeToCaTypeListRequestDTO.model';
import { ChTypeToCaTypeSaveUpdateRequestDTO } from '../../../../../../../common/dataservice/dto/chTypeToCaTypeSaveUpdateRequestDTO.model';
import { CaTypeRequestDTO } from '../../../../../../../common/dataservice/dto/caTypeRequestDTO.model';
import { RelationTabServiceInterface } from '../../../../../../../interfaces/relationTabInterfaces/relationTabService.interface';
import { TipGridColumn } from '../../../../../../tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class ChTypeRelCaTypeService implements RelationTabServiceInterface {
    constructor(public angularDataService: AngularDataService) {

    }
    getRelationRecordList(params: ChTypeToCaTypeListRequestDTO) {
        return this.getChTypeToCaTypeList(params);
    }
    updateSaveRelationRecord(params: ChTypeToCaTypeSaveUpdateRequestDTO) {
        return this.saveUpdateChTypeToCaType(params);
    }
    deleteRelationRecord(params: ChTypeToCaTypeSaveUpdateRequestDTO) {
        return this.deleteChTypeToCaType(params);
    }

    getCATypeList(params: CaTypeRequestDTO) {
        return this.angularDataService.getCaTypeCurrentList(params)
            .pipe(map(response => response.body));
    }

    getChTypeToCaTypeList(params: ChTypeToCaTypeListRequestDTO) {
        return this.angularDataService.getChTypeToCaTypeList(params)
            .pipe(map(response => response.body));
    }

    saveUpdateChTypeToCaType(params: ChTypeToCaTypeSaveUpdateRequestDTO) {
        return this.angularDataService.saveUpdateChTypeToCaType(params)
            .pipe(map(response => response.body));
    }

    deleteChTypeToCaType(params: ChTypeToCaTypeSaveUpdateRequestDTO) {
        return this.angularDataService.deleteChTypeToCaType(params)
            .pipe(map(response => response.body));
    }

    getGridColumns(lang: Map<string, string>, caTypeLookUpData: string[]): Array<TipGridColumn> {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'ChTypeRelCaTypeGrid1',
                "alignment": 'center',
                "dataField": 'caType',
                "caption":   lang['CA_TYPE'],
                "lookup":     {
                    "dataSource": (options) => {
                        let dataSourceConfiguration = {
                            "store": caTypeLookUpData
                        };
                        return dataSourceConfiguration;
                    },
                }
            },
            {
                "alignment":    'center',
                "dataField":    'description',
                "caption":      lang['DESCRIPTION'],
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
