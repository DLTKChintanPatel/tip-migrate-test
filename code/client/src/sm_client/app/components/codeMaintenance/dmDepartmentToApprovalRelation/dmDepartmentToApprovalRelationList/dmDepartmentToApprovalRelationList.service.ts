// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';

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
            alignment: 'center',
            dataField: 'deptNumber',
            caption: lang["DEPARTMENT_NUMBER"]
        },
        {
            alignment: 'center',
            dataField: 'deptCode',
            caption: lang["DEPARTMENT_CODE"]
        },
        {
            alignment: 'center',
            dataField: 'deptName',
            caption: lang["DEPARTMENT_NAME"],
        },
        {
            alignment: 'center',
            dataField: 'businessUnit',
            caption: lang["BUSINESS_UNIT"]
        }
        ]
        return columns;
    }
}

