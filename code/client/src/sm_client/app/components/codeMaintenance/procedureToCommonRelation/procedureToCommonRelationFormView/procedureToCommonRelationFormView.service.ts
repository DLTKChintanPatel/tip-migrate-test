// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { map } from "rxjs/operators";
import { GtCommToCritRequestListDTO } from 'src/sm_client/app/common/dataservice/dto/gtCommToCritRequestListDTO.model';

@Injectable({
    providedIn: 'root',
})
  
export class ProcedureToCommonRelationFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getListGridColumns ( lang ) :  Array<TipGridColumn> { 
        let columns : Array<TipGridColumn> = [
            {
				"id":	'procedureToCommonRelationFormViewGrid1',
                "alignment":    'center',
                "dataField":    'critCode',
                "caption":      lang['COMMON_CALIBRATION_PM_CRITERIA'],
                "allowEditing": true,
                "cellTemplate": "critCodeViewTemplate",
                "editCellTemplate": "critCodeEditTemplate"
            },
            {
				"id":	'procedureToCommonRelationFormViewGrid2',
                "alignment":    'center',
                "dataField":    'critCodeDesc',
                "caption":      lang['DESCRIPTION'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'procedureToCommonRelationFormViewGrid3',
                "alignment":    'center',
                "dataField":    'critCodeOrder',
                "caption":      lang['DISPLAY_ORDER'],
                "allowEditing": true,

            },
            {
				"id":	'procedureToCommonRelationFormViewGrid4',
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang['BUSINESS_UNIT'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
        ];
        return columns;
    }

    saveProcedureToCommCode(params: GtCommToCritRequestListDTO) {
        return this.angularDataService.saveProcedureToCommCode(params).pipe(
          map(response => response.body)
        );
    }

}

