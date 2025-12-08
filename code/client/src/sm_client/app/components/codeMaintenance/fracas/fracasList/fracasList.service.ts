'use strict';

import {Injectable} from "@angular/core";
import {TipGridColumn} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})

export class FracasListService {
    constructor () {
    }

    getListGridColumns(lang : Map<string, string>) {
        let columns :  Array<TipGridColumn> = [
            {
                "alignment": "center",
                "dataField": 'fracasIdentifier',
                "caption":   lang['FRACAS_IDENTIFIER']
            },
            {
                "alignment": "center",
                "dataField": 'description',
                "caption":   lang['DESCRIPTION']
            },
            {
                "alignment": "center",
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
