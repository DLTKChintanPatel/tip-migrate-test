// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ProgramNcrApprovalRelDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/programNcrApprovalRelDeleteRequestDTO.model';
import { ProgramNcrApprovalRelSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/programNcrApprovalRelSaveRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
  
export class ProgramToNcrApprovalRelationResultService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    deleteProgramToNcrApprovalCode(params: ProgramNcrApprovalRelDeleteRequestDTO) {
        return this.angularDataService.deleteProgramToNcrApprovalCode(params).pipe(
          map(response => response.body)
        );
      }

      saveProgramToNcrApprovalCode(params: ProgramNcrApprovalRelSaveRequestDTO) {
        return this.angularDataService.saveProgramToNcrApprovalCode(params).pipe(
          map(response => response.body)
        );
      }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
        {
				"id":	'programToNcrApprovalRelationResultGrid1',
            "alignment":    'center',
            "dataField":    'loginid',
            "caption":      lang["LOGIN_ID"],
            "cellTemplate": "programToNcrApprovalRelationViewTemplate",
            "editCellTemplate": "programToNcrApprovalRelationEditTemplate",
            "validationRules": [
                {
                    "type": "required",
                    "message": lang["ENTER_VALID_LOGIN_ID"]
                },
            ]
        },
        {
				"id":	'programToNcrApprovalRelationResultGrid2',
            "alignment":    'center',
            "dataField":    'firstname' ? 'firstname' : null,
            "caption":      lang["FIRST_NAME"],
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
				"id":	'programToNcrApprovalRelationResultGrid3',
            "alignment":    'center',
            "dataField":    'lastname' ? 'lastname' : null,
            "caption":      lang["LAST_NAME"],
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
				"id":	'programToNcrApprovalRelationResultGrid4',
            "alignment":    'center',
            "dataField":    'whoModified' ? 'whoModified' : null,
            "caption":      lang["REVISED_BY"],
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
				"id":	'programToNcrApprovalRelationResultGrid5',
            "alignment":    'center',
            "dataField":    'dateModified' ? 'dateModified' : null,
            "caption":      lang["DATE_REVISED"],
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
				"id":	'programToNcrApprovalRelationResultGrid6',
            "alignment":    'center',
            "dataField":    'origBusinessUnit',
            "caption":      lang["ORIGINATING_BUSINESS_UNIT"],
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
				"id":	'programToNcrApprovalRelationResultGrid7',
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

