// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class KeyWordListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'keyWordListGrid1',
                "alignment":    'center',
                "dataField":    'keyword',
                "caption":      lang['KEYWORD_CODE']
            },

            {
                "alignment":    'center',
                "dataField":    'appliesToDmViewer',
                "caption":      lang['ALLOW_KEYWOTD_TO_BE_AVAILABLE_ON_THE_DM_VIEWER_QUERY_DROPDOWN_SELECTIONS']
            },
            {
				"id":	'keyWordListGrid2',
                "alignment":    'center',
                "dataField":    'appliesToDm',
                "caption":      lang['APPLIES_TO_DM']
            },
            {
				"id":	'keyWordListGrid3',
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang['REVISED_BY'],
                "allowEditing": false,
            },
            {
				"id":	'keyWordListGrid4',
                "alignment":    'center',
                "dataField":    'dateModified',
                "caption":      lang['DATE_REVISED'],
                "allowEditing": false,
                "format":       'MM/dd/yyyy HH:mm:ss',
                "dataType":     'date'
            },
            {
				"id":	'keyWordListGrid5',
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang['BUSINESS_UNIT']
            } ];
        return columns;
    }
}

