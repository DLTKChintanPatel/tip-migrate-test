// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { DefectFactoryRelDeleteRequestDTO } from '../../../../../../common/dataservice/dto/defectFactoryRelDeleteRequestDTO.model';
import { DefectFactoryRelSaveRequestDTO } from '../../../../../../common/dataservice/dto/defectFactoryRelSaveRequestDTO.model';
import { DefectListRequestDTO } from '../../../../../../common/dataservice/dto/defectListRequestDTO.model';
import { AngularDataService } from '../../../../../../common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
  
export class DefectToFactoryRelationFactoryCodeService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getDefectFactoryData(params: DefectListRequestDTO) {
        return this.angularDataService.getDefectFactoryData(params).pipe(
          map(response => response.body)
        );
    }

    saveDefectToFactoryCode(params: DefectFactoryRelSaveRequestDTO) {
        return this.angularDataService.saveDefectToFactoryCode(params).pipe(
          map(response => response.body)
        );
    }

    deleteDefectToFactoryCode(params: DefectFactoryRelDeleteRequestDTO) {
        return this.angularDataService.deleteDefectToFactoryCode(params).pipe(
            map(response => response.body)
          );
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
            {
				"id":	'defectToFactoryRelationFactoryCodeGrid1',
                "alignment":    'center',
                "dataField":    'factoryCode',
                "caption":      lang["FACTORY_CODE"],
                //"customizeText": (e) => e.value ? e.value.toUpperCase() : null,
                "cellTemplate": "factoryCodeViewTemplate",
                "editCellTemplate": "factoryCodeEditTemplate",
                "validationRules":  [
                    {
                        "type":    "required",
                        "message": lang["ENTER_VALID_FACTORY_CODE"]
                    },
                ]
            },
            {
				"id":	'defectToFactoryRelationFactoryCodeGrid2',
                "alignment":    'center',
                "dataField":    'factoryDesc',
                "caption":      lang["DESCRIPTION"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'defectToFactoryRelationFactoryCodeGrid3',
                "alignment":    'center',
                "dataField":    'whoModified', // ? 'whoModified' : null, // MIGRATION: Always truthy expression fixed
                "caption":      lang["REVISED_BY"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'defectToFactoryRelationFactoryCodeGrid4',
                "alignment":    'center',
                "dataField":    'dateModified', // ? 'dateModified' : null, // MIGRATION: Always truthy expression fixed
                "caption":      lang["DATE_REVISED"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'defectToFactoryRelationFactoryCodeGrid5',
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang["ORIGINATING_BUSINESS_UNIT"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'defectToFactoryRelationFactoryCodeGrid6',
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang["BUSINESS_UNIT"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
        ]
        return columns;
    }
}

