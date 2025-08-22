// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class RiMaintainLocByInspectionListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'riMaintainLocByInspectionListGrid1',
                alignment: 'center',
                dataField: 'receiverNum',
                caption:    lang['RECEIVER_NUMBER']
            },
            {
				"id":	'riMaintainLocByInspectionListGrid2',
                alignment: 'center',
                dataField: 'partNumber',
                caption:    lang['PART_NUMBER']
            },
            {
				"id":	'riMaintainLocByInspectionListGrid3',
                alignment: 'center',
                dataField: 'dateRec',
                dataType : 'date',
                caption:    lang['DATE_RECEIVED']
            },
            {
				"id":	'riMaintainLocByInspectionListGrid4',
                alignment: 'center',
                dataField: 'supplier',
                caption:    lang['SUPPLIER']
            },
            {
				"id":	'riMaintainLocByInspectionListGrid5',
                alignment: 'center',
                dataField: 'supplierName',
                caption:    lang['SUPPLIER_NAME']
            },
            {
				"id":	'riMaintainLocByInspectionListGrid6',
                alignment: 'center',
                dataField: 'poNumber',
                caption:    lang['PO_NUMBER'],
            },
            {
				"id":	'riMaintainLocByInspectionListGrid7',
                alignment: 'center',
                dataField: 'location',
                caption:    lang['LOCATION_CODE']
            },
            {
				"id":	'riMaintainLocByInspectionListGrid8',
                alignment: 'center',
                dataField: 'warehouse',
                caption:    lang['WAREHOUSE']
            },
            {
				"id":	'riMaintainLocByInspectionListGrid9',
                alignment: 'center',
                dataField: 'wdsProject',
                caption:    lang['PROJECT']
            },
            {
				"id":	'riMaintainLocByInspectionListGrid10',
                alignment: 'center',
                dataField: 'factoryCode',
                caption:    lang['FACTORY_CODE']
            },
            {
				"id":	'riMaintainLocByInspectionListGrid11',
                alignment: 'center',
                dataField: 'siteCode',
                caption:    lang['SITE_CODE']
            }
        ]
        return columns;
    }
}

