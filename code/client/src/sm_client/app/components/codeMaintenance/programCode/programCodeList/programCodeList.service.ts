// LINT_TAG E99BA028D93DBB22BF84E777A8E880D4865A89AEF879CA65D2EECE1430B7A10A
'use strict';
import {Injectable} from "@angular/core";
import {TipGridColumn} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})

export class ProgramCodeListService {

    constructor ( ) {
    }

    getListGridColumns(lang : Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'programCodeListGrid1',
                "alignment": 'center',
                "dataField": 'programCode',
                "caption":   lang['PROGRAM_CODE']
            },
            {
				"id":	'programCodeListGrid2',
                "alignment": 'center',
                "dataField": 'programDesc',
                "caption":   lang['DESCRIPTION']
            },
            {
				"id":	'programCodeListGrid3',
                "alignment":          'center',
                "dataField":          'appliesToFracas',
                "caption":            lang['APPLIES_TO_FRACAS'],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToFracas == 'T' || data.appliesToFracas == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'useAutogenTraceInRi',
                "caption":            lang['AUTO_GENERATED_TRACE_CODES_WILL_BE_APPLIED_TO_RECEIVERS'],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.useAutogenTraceInRi == 'T' || data.useAutogenTraceInRi == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'useProgramMrbAppr',
                "caption":            lang['USE_PROGRAM_TO_NCR_OR_PLAN_RELATION_FOR_APPROVING_THIS_PROGRAM'],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.useProgramMrbAppr == 'T' || data.useProgramMrbAppr == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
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