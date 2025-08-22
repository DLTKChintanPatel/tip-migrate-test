// LINT_TAG FA19348782754C3D6C1D9716F4B492DE8D6905FDA5514E404544F4569FF3E660
'use strict';

import {TipGridColumn} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {Injectable} from "@angular/core";

@Injectable({
    providedIn: 'root',
})
export class DepartmentListService {
    constructor() {
    }

    getListGridColumns(lang : Map<string, string>) {
        let columns : Array<TipGridColumn>= [
            {
				"id":	'departmentListGrid1',
                "alignment": 'center',
                "dataField": 'deptNumber',
                "caption":   lang['DEPARTMENT_NUMBER']
            },
            {
				"id":	'departmentListGrid2',
                "alignment": 'center',
                "dataField": 'deptCode',
                "caption":   lang['DEPARTMENT_CODE']
            },
            {
				"id":	'departmentListGrid3',
                "alignment": 'center',
                "dataField": 'deptName',
                "caption":   lang['DEPARTMENT_NAME']
            },
            {
				"id":	'departmentListGrid4',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            },
            {
				"id":	'departmentListGrid5',
                "alignment": 'center',
                "dataField": 'appliesToDmViewer',
                "caption":   lang['ALLOW_DEPARTMENT_NUMBER_TO_BE_AVAILABLE_ON_THE_DM_VIEWER_QUERY_DROPDOWN_SELECTIONS_WHEN_THE_USER_IS_NOT_LOGGED_IN'],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToDmViewer == 'T' || data.appliesToDmViewer == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang['REVISED_BY']
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   lang['DATE_REVISED']
            }
        ];
        return columns;
    }
}
