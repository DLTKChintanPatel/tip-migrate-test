// LINT_TAG 6CAE7DDAB3F48EA91A4B974889D1BC3CACA80195DBDD08FE8AB34735BC9B511D
'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { CmTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cmTypeRequestDTO.model';
import { CaTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/caTypeRequestDTO.model';
import { CmTypeCaTypeRelUpdateSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cmTypeCaTypeRelUpdateSaveRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
export class CmTypeRelCaTypeService {
    constructor (private angularDataService: AngularDataService) {}

    getCATypeList(params: CaTypeRequestDTO) {
        return this.angularDataService.getCaTypeCurrentList(params).pipe(map(response => response.body));
    }

    getCmTypeToCaTypeList(params: CmTypeRequestDTO) {
        return this.angularDataService.getCmTypeToCaTypeList(params).pipe(map(response => response.body));
    }

    saveUpdateCmTypeToCaType(params: CmTypeCaTypeRelUpdateSaveRequestDTO) {
        return this.angularDataService.saveUpdateCmTypeToCaType(params).pipe(map(response => response.body));
    }

    deleteCmTypeToCaType(params: CmTypeCaTypeRelUpdateSaveRequestDTO) {
        return this.angularDataService.deleteCmTypeToCaType(params).pipe(map(response => response.body));
    }

    getGridColumns(lang, caTypeLookUpData): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'caType',
                "caption":   lang.CA_TYPE,
                "lookup":    {
                    "dataSource": caTypeLookUpData
                }
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "caption":      lang.DATE_REVISED,
                "dataType":     'datetime',
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }
}