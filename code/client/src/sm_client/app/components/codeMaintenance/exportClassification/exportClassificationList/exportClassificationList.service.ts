// LINT_TAG BF5B9F0FA000F41E41C327E8C41BBB7C11E7F2156C2783B003262D71E1DDFE9B
'use strict';

import {Injectable} from "@angular/core";
import {TipGridColumn} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})

export class ExportClassificationListService {
    constructor ( ) {
    }

    getListGridColumns(lang : Map<string,string>) {
        let columns : Array<TipGridColumn>= [
            {
				"id":	'exportClassificationListGrid1',
                "alignment": 'center',
                "dataField": 'exportClassification',
                "caption":   lang['EXPORT_CLASSIFICATION']
            },
            {
				"id":	'exportClassificationListGrid2',
                "alignment": 'center',
                "dataField": 'exportClassificationDesc',
                "caption":   lang['DESCRIPTION']
            },
            {
				"id":	'exportClassificationListGrid3',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            },
            {
				"id":	'exportClassificationListGrid4',
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang['REVISED_BY']
            },
            {
				"id":	'exportClassificationListGrid5',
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
