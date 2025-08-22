// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class ManufacturerSiteListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'manufacturerSiteListGrid1',
                "alignment": 'center',
                "dataField": 'manufactureSite',
                "caption":   lang['MANUFACTURER_SITE']
            },
            {
				"id":	'manufacturerSiteListGrid2',
                "alignment": 'center',
                "dataField": 'manufactureSiteDesc',
                "caption":   lang['DESCRIPTION']
            },
            {
				"id":	'manufacturerSiteListGrid3',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            },
            {
				"id":	'manufacturerSiteListGrid4',
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang['REVISED_BY']
            },
            {
				"id":	'manufacturerSiteListGrid5',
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

