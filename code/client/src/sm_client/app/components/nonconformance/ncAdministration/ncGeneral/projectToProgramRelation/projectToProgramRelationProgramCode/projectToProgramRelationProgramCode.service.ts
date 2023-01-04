// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { ProgramCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/programCodeListRequestDTO.model';
import { ProjectListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/projectListRequestDTO.model';
import { ProjectProgramRelDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/projectProgramRelDeleteRequestDTO.model';
import { ProjectProgramRelSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/projectProgramRelSaveRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import {AngularDataService} from "../../../../../../common/dataservice/angularDataService.service";


@Injectable({
    providedIn: 'root',
})

export class ProjectToProgramRelationProgramCodeService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getProjectProgramData(params: ProjectListRequestDTO) {
        return this.angularDataService.getProjectProgramData(params).pipe(
          map(response => response.body)
        );
    }

    saveProjectToProgramCode(params: ProjectProgramRelSaveRequestDTO) {
        return this.angularDataService.saveProjectToProgramCode(params).pipe(
          map(response => response.body)
        );
    }

    deleteProjectToProgramCode(params: ProjectProgramRelDeleteRequestDTO) {
        return this.angularDataService.deleteProjectToProgramCode(params).pipe(
          map(response => response.body)
        );
    }

    getProgramCodeList(params: ProgramCodeListRequestDTO) {
        return this.angularDataService.getProgramCodeList(params).pipe(
          map(response => response.body)
        );
    }

    getListGridColumns(lang) {
        let columns:TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'programCode',
                "caption":      lang.PROGRAM_CODE,
                "allowEditing": true,
                "cellTemplate": "programCodeViewTemplate",
                "editCellTemplate": "programCodeEditTemplate"
            },
            {
                "alignment":    'center',
                "dataField":    'programDesc',
                "caption":      lang.DESCRIPTION,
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
                "dataField":    'dateModified',
                "caption":      lang.DATE_REVISED,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }
}

