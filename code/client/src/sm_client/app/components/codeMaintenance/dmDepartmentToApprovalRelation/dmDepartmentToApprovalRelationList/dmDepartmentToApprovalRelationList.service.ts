// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class DmDepartmentToApprovalRelationListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
				"id":	'dmDepartmentToApprovalRelationListGrid1',
            alignment: 'center',
            dataField: 'deptNumber',
            caption: lang["DEPARTMENT_NUMBER"]
        },
        {
				"id":	'dmDepartmentToApprovalRelationListGrid2',
            alignment: 'center',
            dataField: 'deptCode',
            caption: lang["DEPARTMENT_CODE"]
        },
        {
				"id":	'dmDepartmentToApprovalRelationListGrid3',
            alignment: 'center',
            dataField: 'deptName',
            caption: lang["DEPARTMENT_NAME"],
        },
        {
				"id":	'dmDepartmentToApprovalRelationListGrid4',
            alignment: 'center',
            dataField: 'businessUnit',
            caption: lang["BUSINESS_UNIT"]
        }
        ]
        return columns;
    }
}

