// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { GDepartmentsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gDepartmentsRequestDTO.model';
import { GDepartmentToAprovalRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gDepartmentToAprovalRequestDTO.model';
import { UpdateDerpartmentToApprovalRelationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/updateDerpartmentToApprovalRelationRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { DmDepartmentToApprovalRelationFormView } from './dmDepartmentToApprovalRelationFormView.component';

@Injectable({
    providedIn: 'root',
})
  
export class DmDepartmentToApprovalRelationFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getGDepartmentToApprovalList(params: GDepartmentsRequestDTO) {
        return this.angularDataService.getGDepartmentToApprovalList(params)
        .pipe(map(response => response.body));;
    }

    deleteGDeptToApprovalRecord(params: GDepartmentToAprovalRequestDTO) {
    return this.angularDataService.deleteGDeptToApprovalRecord(params)
    .pipe(map(response => response.body));;
    }

    updateGDepartmentToApprovalList(params: UpdateDerpartmentToApprovalRelationRequestDTO ) {
    return this.angularDataService.updateGDepartmentToApprovalList(params)
    .pipe(map(response => response.body));;
    }

    getRelationGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
            {
				"id":	'dmDepartmentToApprovalRelationFormViewGrid1',
                "alignment":    'center',
                "dataField":    'approvalGroup',
                "caption":      lang["PERSONAPPROVAL_GROUP"],
                "cellTemplate": "approvalGroupViewTemplate",
                "editCellTemplate": "approvalGroupEditTemplate",
            },
            {
				"id":	'dmDepartmentToApprovalRelationFormViewGrid2',
                "alignment":    'center',
                "dataField":    'asmntOrder',
                "caption":      lang["ASSIGNMENT_ORDER"],
            },
			{
				"id":	'dmDepartmentToApprovalRelationFormViewGrid3',
                "alignment":    'center',
                "dataField":    'approvals',
                "caption":      lang["APPROVAL"],
                "dataType": 'boolean',
                calculateCellValue: function (data) {
                    let cellValue = (data.approvals == 'T' || data.approvals == true) ? true : false;
                    return cellValue;
                }
            },
            {
                "alignment":    'center',
                "dataField":    'notification',
                "caption":      lang["NOTIFICATION"],
                "dataType": 'boolean',
                calculateCellValue: function (data) {
                    let cellValue = (data.notification == 'T' || data.notification == true) ? true : false;
                    return cellValue;
                }
            },
            {
                "alignment":    'center',
                "dataField":    'revisedBy',
                "caption":      lang["REVISED_BY"],
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'dateRevised',
                "caption":      lang["REVISED_DATE"],
                "allowEditing": false,
                "dataType" : 'date'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang["BUSINESS_UNIT"],
                "allowEditing": false,
            },
        ]
        return columns;
    }
}

