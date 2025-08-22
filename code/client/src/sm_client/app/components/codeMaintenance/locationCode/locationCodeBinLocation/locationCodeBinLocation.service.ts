// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { LocCodeBinRelListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/locCodeBinRelListRequestDTO.model';
import { LocCodeBinRelSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/locCodeBinRelSaveRequestDTO.model';
import { SaveLocationCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveLocationCodeRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
  
export class LocationCodeBinLocationService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    listLocationCodeBinLocations(params: LocCodeBinRelListRequestDTO) {
        return this.angularDataService.listLocationCodeBinLocations(params).pipe(
            map(response => response.body)
        )
    }

    saveUpdateLocationCodeBinLocation(params: LocCodeBinRelSaveRequestDTO) {
        return this.angularDataService.saveUpdateLocationCodeBinLocation(params).pipe(
            map(response => response.body)
        )
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
            {
				"id":	'locationCodeBinLocationGrid1',
                "allowEditing": true,
                "alignment":    'center',
                "dataField":    'binLocationCode',
                "caption":      lang['BIN_LOCATION'],
                "cellTemplate": "binLocationViewTemplate",
                "editCellTemplate": "binLocationEditTemplate"
            },
            {
				"id":	'locationCodeBinLocationGrid2',
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'description',
                "caption":      lang['DESCRIPTION'],
                "cssClass":     'readonly'
            },
            {
				"id":	'locationCodeBinLocationGrid3',
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang['ORIGINATING_BUSINESS_UNIT'],
                "cssClass":     'readonly'
            },
            {
				"id":	'locationCodeBinLocationGrid4',
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang['BUSINESS_UNIT'],
                "cssClass":     'readonly'
            }
        ]
        return columns;
    }
  
}

