// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';


@Injectable({
  providedIn: 'root',
})

export class ProgramToNcrApprovalRelationListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
				"id":	'programToNcrApprovalRelationListGrid1',
            "alignment": 'center',
            "dataField": 'programCode',
            "caption":   lang["PROGRAM_CODE"]
        },
        {
				"id":	'programToNcrApprovalRelationListGrid2',
            "alignment": 'center',
            "dataField": 'programDesc',
            "caption":   lang["DESCRIPTION"]
        },
        {
				"id":	'programToNcrApprovalRelationListGrid3',
            "alignment":          'center',
            "dataType":           "boolean",
            "dataField":          'useProgramMrbAppr',
            "caption":            lang["NCR_REL_APPROVING_PROGRAM"],
            "calculateCellValue": function (data) {
                let cellvalue = (data.useProgramMrbAppr == 'T' || data.useProgramMrbAppr == true) ? true : false;
                return cellvalue;
            },
        },
        {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang["BUSINESS_UNIT"]
        }
        ]
        return columns;
    }
}

