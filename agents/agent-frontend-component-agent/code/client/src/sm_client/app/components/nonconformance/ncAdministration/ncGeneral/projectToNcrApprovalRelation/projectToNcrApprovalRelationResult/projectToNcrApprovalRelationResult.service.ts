// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ProjectListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/projectListRequestDTO.model';
import { ProjectNcrApprovalRelDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/projectNcrApprovalRelDeleteRequestDTO.model';
import { ProjectNcrApprovalRelSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/projectNcrApprovalRelSaveRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';


@Injectable({
    providedIn: 'root',
})
  
export class ProjectToNcrApprovalRelationResultService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getProjectNcrApprovalData(params: ProjectListRequestDTO) {
        return this.angularDataService.getProjectNcrApprovalData(params).pipe(
          map(response => response.body)
        );
      }

    saveProjectToNcrApprovalCode(params: ProjectNcrApprovalRelSaveRequestDTO) {
        return this.angularDataService.saveProjectToNcrApprovalCode(params).pipe(
            map(response => response.body)
        );
    }

    deleteProjectToNcrApprovalCode(params: ProjectNcrApprovalRelDeleteRequestDTO) {
        return this.angularDataService.deleteProjectToNcrApprovalCode(params).pipe(
            map(response => response.body)
        );
    }

    getListGridColumns(lang: Map<string, string>) : TipGridColumn[] {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
            {
				"id":	'projectToNcrApprovalRelationResultGrid1',
                "alignment":    'center',
                "dataField":    'loginid',
                "caption":      lang["LOGIN_ID"],
                "cellTemplate": "projectToNcrApprovalRelationViewTemplate",
                "editCellTemplate": "projectToNcrApprovalRelationEditTemplate",
                "validationRules": [
                    {
                        "type": "required",
                        "message": lang["ENTER_VALID_LOGIN_ID"]
                    },
                ]
            },
            {
				"id":	'projectToNcrApprovalRelationResultGrid2',
                "alignment":    'center',
                "dataField":    'firstname' ? 'firstname' : null,
                "caption":      lang["FIRST_NAME"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
			{
				"id":	'projectToNcrApprovalRelationResultGrid3',
                "alignment":    'center',
                "dataField":    'lastname' ? 'lastname' : null,
                "caption":      lang["LAST_NAME"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'projectToNcrApprovalRelationResultGrid4',
                "alignment":    'center',
                "dataField":    'whoModified' ? 'whoModified' : null,
                "caption":      lang["REVISED_BY"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'projectToNcrApprovalRelationResultGrid5',
                "alignment":    'center',
                "dataField":    'dateModified' ? 'dateModified' : null,
                "caption":      lang["DATE_REVISED"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'projectToNcrApprovalRelationResultGrid6',
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang["ORIGINATING_BUSINESS_UNIT"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'projectToNcrApprovalRelationResultGrid7',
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

