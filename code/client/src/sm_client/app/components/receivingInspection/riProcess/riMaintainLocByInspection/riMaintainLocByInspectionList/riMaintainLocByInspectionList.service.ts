// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from '../../../../tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class RiMaintainLocByInspectionListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
                alignment: 'center',
                dataField: 'receiverNum',
                caption:    lang['RECEIVER_NUMBER']
            },
            {
                alignment: 'center',
                dataField: 'partNumber',
                caption:    lang['PART_NUMBER']
            },
            {
                alignment: 'center',
                dataField: 'dateRec',
                dataType : 'date',
                caption:    lang['DATE_RECEIVED']
            },
            {
                alignment: 'center',
                dataField: 'supplier',
                caption:    lang['SUPPLIER']
            },
            {
                alignment: 'center',
                dataField: 'supplierName',
                caption:    lang['SUPPLIER_NAME']
            },
            {
                alignment: 'center',
                dataField: 'poNumber',
                caption:    lang['PO_NUMBER'],
            },
            {
                alignment: 'center',
                dataField: 'location',
                caption:    lang['LOCATION_CODE']
            },
            {
                alignment: 'center',
                dataField: 'warehouse',
                caption:    lang['WAREHOUSE']
            },
            {
                alignment: 'center',
                dataField: 'wdsProject',
                caption:    lang['PROJECT']
            },
            {
                alignment: 'center',
                dataField: 'factoryCode',
                caption:    lang['FACTORY_CODE']
            },
            {
                alignment: 'center',
                dataField: 'siteCode',
                caption:    lang['SITE_CODE']
            }
        ]
        return columns;
    }
}

