// LINT_TAG 7B6623E7C1991C0E6518BAD8AA6AF100E1F4E49D30DBA101117C8F131B200558
'use strict';

import {Injectable} from "@angular/core";
import {TipGridColumn} from "../../../tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})

export class ProductSubgroupListService {
    constructor ( ) {
    }

    getListGridColumns(lang: Map< string, string > ) {
        let columns : Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'productSubgroup',
                "caption":   lang['PRODUCT_SUBGROUP']
            },
            {
                "alignment": 'center',
                "dataField": 'productSubgroupDesc',
                "caption":   lang['DESCRIPTION']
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
