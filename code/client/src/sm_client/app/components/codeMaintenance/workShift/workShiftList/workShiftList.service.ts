// LINT_TAG 14FD16625A212C7E27BB6F738664FED5A93217E15F2C37D7B3343C9E847E9C63
'use strict';
import {Injectable} from "@angular/core";
import {TipGridColumn} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})

export class WorkShiftListService {
    constructor () {
      
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns: Array<TipGridColumn> = [{
            "alignment": 'center',
            "dataField": 'workShift',
            "caption":   lang['WORK_SHIFT']
        },
        {
				"id":	'workShiftListGrid1',
            "alignment": 'center',
            "dataField": 'workShiftDesc',
            "caption":   lang['DESCRIPTION']
        },
        {
				"id":	'workShiftListGrid2',
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang['BUSINESS_UNIT']
        },
        {
				"id":	'workShiftListGrid3',
            "alignment": 'center',
            "dataField": 'revisedBy',
            "caption":   lang['REVISED_BY']
        },
        {
				"id":	'workShiftListGrid4',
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
