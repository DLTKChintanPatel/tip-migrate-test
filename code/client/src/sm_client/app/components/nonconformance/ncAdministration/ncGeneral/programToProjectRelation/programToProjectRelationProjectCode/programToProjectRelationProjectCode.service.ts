// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { ProgramListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/programListRequestDTO.model';
import { ProgramProjectRelDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/programProjectRelDeleteRequestDTO.model';
import { ProgramProjectRelSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/programProjectRelSaveRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { AngularDataService } from '../../../../../../common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
  
export class ProgramToProjectRelationProjectCodeService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getProgramProjectData(params: ProgramListRequestDTO) {
        return this.angularDataService.getProgramProjectData(params).pipe(
          map(response => response.body)
        );
    }

    saveProgramToProjectCode(params: ProgramProjectRelSaveRequestDTO) {
        return this.angularDataService.saveProgramToProjectCode(params).pipe(
          map(response => response.body)
        );
    }

    deleteProgramToProjectCode(params: ProgramProjectRelDeleteRequestDTO) {
        return this.angularDataService.deleteProgramToProjectCode(params).pipe(
            map(response => response.body)
          );
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
            {
				"id":	'programToProjectRelationProjectCodeGrid1',
                "alignment":    'center',
                "dataField":    'project',
                "caption":      lang["PROJECT_CODE"],
                "validationRules" : [
                    {
                        "type":    "required",
                        "message": lang["ENTER_VALID_PROJECT_CODE"]
                    },
                    
                ],
                "cellTemplate": "projectCodeViewTemplate",
                "editCellTemplate": "projectCodeEditTemplate",
            },
            {
				"id":	'programToProjectRelationProjectCodeGrid2',
                "alignment":    'center',
                "dataField":    'projectDesc' ? 'projectDesc' : null,
                "caption":      lang["DESCRIPTION"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'programToProjectRelationProjectCodeGrid3',
                "alignment":    'center',
                "dataField":    'whoModified' ? 'whoModified' : null,
                "caption":      lang["REVISED_BY"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'programToProjectRelationProjectCodeGrid4',
                "alignment":    'center',
                "dataField":    'dateModified' ? 'dateModified' : null,
                "caption":      lang["DATE_REVISED"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'programToProjectRelationProjectCodeGrid5',
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang["ORIGINATING_BUSINESS_UNIT"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'programToProjectRelationProjectCodeGrid6',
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

