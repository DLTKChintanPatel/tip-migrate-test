// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class SupplierTypeListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'supplierTypeListGrid1',
                "allowEditing":     false,
                "alignment":        'center',
                "dataField":        'vendorType',
                "caption":          lang['SUPPLIER_TYPE']
            },
            {
				"id":	'supplierTypeListGrid2',
                "allowEditing":     false,
                "alignment":        'center',
                "dataField":        'vendorTypeDesc',
                "caption":          lang['DESCRIPTION']
            },
            {
				"id":	'supplierTypeListGrid3',
                "allowEditing":     false,
                "alignment":        'center',
                "dataField":        'businessUnit',
                "caption":          lang['BUSINESS_UNIT']
            },
            {
				"id":	'supplierTypeListGrid4',
                "allowEditing":     false,
                "alignment":        'center',
                "dataField":        'dateRevised',
                "dataType":         'date',
                "caption":          lang['DATE_REVISED']
            },
            {
				"id":	'supplierTypeListGrid5',
                "allowEditing":     false,
                "alignment":        'center',
                "dataField":        'revisedBy',
                "caption":          lang['REVISED_BY'],
            }
        ];
        return columns;
    }
}

