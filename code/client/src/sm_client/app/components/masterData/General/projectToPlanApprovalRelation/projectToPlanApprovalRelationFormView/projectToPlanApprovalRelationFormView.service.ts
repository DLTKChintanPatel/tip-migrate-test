// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { DeleteGdProjectToLoginRequestDTO } from 'src/sm_client/app/common/dataservice/dto/deleteGdProjectToLoginRequestDTO.model';
import { GdProjectToLoginListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gdProjectToLoginListRequestDTO.model';
import { SaveUpdateGdProjectToLoginRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveUpdateGdProjectToLoginRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";

@Injectable({
    providedIn: 'root',
})

export class ProjectToPlanApprovalRelationFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getGdProjectToLoginList(params: GdProjectToLoginListRequestDTO) {
        return this.angularDataService.getGdProjectToLoginList(params).pipe(
          map(response => response.body)
        );
    }

    deleteGdProjectToLogin(params: DeleteGdProjectToLoginRequestDTO) {
        return this.angularDataService.deleteGdProjectToLogin(params).pipe(
          map(response => response.body)
        );
    }

    saveUpdateGdProjectToLogin(params: SaveUpdateGdProjectToLoginRequestDTO) {
        return this.angularDataService.saveUpdateGdProjectToLogin(params).pipe(
          map(response => response.body)
        );
    }

    getListGridColumns(lang) {
        let columns:TipGridColumn[] = 
        [
            {
                "alignment":    'center',
                "dataField":    'loginid',
                "caption":      lang.LOGIN_ID,
                "allowEditing": true,
                "cellTemplate": "loginIdViewTemplate",
                "editCellTemplate": "loginIdEditTemplate"
            },
            {
                "alignment":    'center',
                "dataField":    'firstname',
                "caption":      lang.FIRST_NAME,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'lastname',
                "caption":      lang.LAST_NAME,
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
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }
}

