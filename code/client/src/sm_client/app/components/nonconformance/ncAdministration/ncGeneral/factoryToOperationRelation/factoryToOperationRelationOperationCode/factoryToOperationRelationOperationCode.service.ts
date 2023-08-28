// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { AngularDataService } from '../../../../../../common/dataservice/angularDataService.service';
import { FactoryListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/factoryListRequestDTO.model';
import { FactoryOperationRelSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/factoryOperationRelSaveRequestDTO.model';
import { FactoryOperationRelDeleteRequest } from 'src/sm_client/app/common/dataservice/dto/factoryOperationRelDeleteRequest.model';

@Injectable({
    providedIn: 'root',
})
  
export class FactoryToOperationRelationOperationCodeService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
            {
				"id":	'factoryToOperationRelationOperationCodeGrid1',
                "alignment":    'center',
                "dataField":    'operationCode',
                "caption":      lang['OPERATION_CODE'],
                //"validationRules": [{ type: "required" }],
                "customizeText": (e) => e.value ? e.value.toString().toUpperCase() : null,
                "cellTemplate": "defectCodeViewTemplate",
                "editCellTemplate": "defectCodeEditTemplate"
            },
            {
				"id":	'factoryToOperationRelationOperationCodeGrid2',
                "alignment":    'center',
                "dataField":    'operationDesc' ? 'operationDesc' : null,
                "caption":      lang['DESCRIPTION'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'factoryToOperationRelationOperationCodeGrid3',
                "alignment":    'center',
                "dataField":    'whoModified' ? 'whoModified' : null,
                "caption":      lang['REVISED_BY'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'factoryToOperationRelationOperationCodeGrid4',
                "alignment":    'center',
                "dataField":    'dateModified' ? 'dateModified' : null,
                "caption":      lang['DATE_REVISED'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'factoryToOperationRelationOperationCodeGrid5',
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang['ORIGINATING_BUSINESS_UNIT'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'factoryToOperationRelationOperationCodeGrid6',
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang['BUSINESS_UNIT'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
        ];
        return columns;
    }

    getFactoryOperationData(params: FactoryListRequestDTO) {
        return this.angularDataService.getFactoryOperationData(params).pipe(
            map(response => response.body)
        );
    }

    deleteFactoryToOperationCode(params: FactoryOperationRelDeleteRequest) {
        return this.angularDataService.deleteFactoryToOperationCode(params).pipe(
            map(response => response.body)
        );
    }

    saveFactoryToOperationCode(params: FactoryOperationRelSaveRequestDTO) {
        return this.angularDataService.saveFactoryToOperationCode(params).pipe(
            map(response => response.body)
        );
    }
}

