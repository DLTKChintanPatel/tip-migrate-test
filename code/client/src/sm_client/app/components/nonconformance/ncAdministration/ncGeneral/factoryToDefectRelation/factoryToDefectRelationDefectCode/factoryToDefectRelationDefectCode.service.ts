'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { DefectFactoryRelSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/defectFactoryRelSaveRequestDTO.model';
import { DefectFactoryRelDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/defectFactoryRelDeleteRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
  
export class FactoryToDefectRelationDefectCodeService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveFactoryToDefectCode(params: DefectFactoryRelSaveRequestDTO) {
        return this.angularDataService.saveFactoryToDefectCode(params).pipe(
          map(response => response.body)
        );
    }

    deleteFactoryToDefectCode(params: DefectFactoryRelDeleteRequestDTO) {
        return this.angularDataService.deleteFactoryToDefectCode(params).pipe(
            map(response => response.body)
          );
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'factoryToDefectRelationDefectCodeGrid1',
                "alignment":    'center',
                "dataField":    'defectCode',
                "caption":      lang['DEFECT_CODE'],
                // "customizeText": (e) => e.value ? (e.value as string).toUpperCase() : null,
                "cellTemplate": "defectCodeViewTemplate",
                "editCellTemplate": "defectCodeEditTemplate"
            },
            {
				"id":	'factoryToDefectRelationDefectCodeGrid2',
                "alignment":    'center',
                "dataField":    'defLongDesc', // ? 'defLongDesc' : null, // MIGRATION: Always truthy expression fixed
                "caption":      lang['DESCRIPTION'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'factoryToDefectRelationDefectCodeGrid3',
                "alignment":    'center',
                "dataField":    'whoModified', // ? 'whoModified' : null, // MIGRATION: Always truthy expression fixed
                "caption":      lang['REVISED_BY'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'factoryToDefectRelationDefectCodeGrid4',
                "alignment":    'center',
                "dataField":    'dateModified', // ? 'dateModified' : null, // MIGRATION: Always truthy expression fixed
                "caption":      lang['DATE_REVISED'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'factoryToDefectRelationDefectCodeGrid5',
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang['ORIGINATING_BUSINESS_UNIT'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'factoryToDefectRelationDefectCodeGrid6',
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang['BUSINESS_UNIT'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
        ];
        return columns;
    }
}

