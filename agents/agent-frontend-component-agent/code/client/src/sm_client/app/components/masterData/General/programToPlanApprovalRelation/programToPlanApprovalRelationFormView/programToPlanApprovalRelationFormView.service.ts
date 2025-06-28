'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { DeleteGdProgramToLoginRequestDTO } from 'src/sm_client/app/common/dataservice/dto/deleteGdProgramToLoginRequestDTO.model';
import { SaveUpdateGdProgramToLoginRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveUpdateGdProgramToLoginRequestDTO.model';
import { GdProgramToLoginListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gdProgramToLoginListRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
export class ProgramToPlanApprovalRelationFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveUpdateGdProgramToLogin(params: SaveUpdateGdProgramToLoginRequestDTO) {
        return this.angularDataService.saveUpdateGdProgramToLogin(params).pipe(
          map(response => response.body)
        );
    }

    deleteGdProgramToLogin(params: DeleteGdProgramToLoginRequestDTO) {
        return this.angularDataService.deleteGdProgramToLogin(params).pipe(
            map(response => response.body)
          );
    }

    getGdProgramToLoginList(params: GdProgramToLoginListRequestDTO) {
        return this.angularDataService.getGdProgramToLoginList(params).pipe(
          map(response => response.body)
        );
      }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'programToPlanApprovalRelationFormViewGrid1',
                "alignment":    'center',
                "dataField":    'loginid',
                "caption":      lang['LOGIN_ID'],
                "allowEditing": true,
                "cellTemplate": "loginIdViewTemplate",
                "editCellTemplate": "loginIdEditTemplate"
            },
            {
				"id":	'programToPlanApprovalRelationFormViewGrid2',
                "alignment":    'center',
                "dataField":    'firstname',
                "caption":      lang['FIRST_NAME'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'programToPlanApprovalRelationFormViewGrid3',
                "alignment":    'center',
                "dataField":    'lastname',
                "caption":      lang['LAST_NAME'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'programToPlanApprovalRelationFormViewGrid4',
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang['REVISED_BY'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'programToPlanApprovalRelationFormViewGrid5',
                "alignment":    'center',
                "dataField":    'dateModified',
                "caption":      lang['DATE_REVISED'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'programToPlanApprovalRelationFormViewGrid6',
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang['BUSINESS_UNIT'],
                "allowEditing": false,
                "cssClass": 'readonly'
            }
        ];
        return columns;
    }
}

