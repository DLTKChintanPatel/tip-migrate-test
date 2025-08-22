// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class CaVoidListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
				"id":	'caVoidListGrid1',
              alignment: 'center',
              dataField: 'casn',
              caption:   lang['CASN'],
          },
          {
				"id":	'caVoidListGrid2',
              alignment: 'center',
              dataField: 'canumber',
              caption:   lang['CANUMBER']
          },
          {
				"id":	'caVoidListGrid3',
              alignment: 'center',
              dataField: 'caNcnumber',
              caption:   lang['NCNUMBER']
          },
          {
				"id":	'caVoidListGrid4',
              alignment: 'center',
              dataField: 'caStatus',
              caption:   lang['STATUS']
          },
          {
				"id":	'caVoidListGrid5',
              alignment: 'center',
              dataField: 'caSummary',
              caption:   lang['SUMMARY']
          },
          {
				"id":	'caVoidListGrid6',
              alignment: 'center',
              dataField: 'caSupplier',
              caption:   lang['SUPPLIER']
          },
          {
				"id":	'caVoidListGrid7',
              alignment: 'center',
              dataField: 'caWhoResp',
              caption:   lang['ASSIGNED_TO']
          },
          {
				"id":	'caVoidListGrid8',
              alignment: 'center',
              dataField: 'caPn',
              caption:   lang['PART_NUMBER']
          },
          {
				"id":	'caVoidListGrid9',
              alignment: 'center',
              dataField: 'workOrder',
              caption:   lang['WORK_ORDER']
          },
          {
				"id":	'caVoidListGrid10',
              alignment: 'center',
              dataField: 'deptName',
              caption:   lang['ASSIGNEE_DEPARTMENT']
          },
          {
				"id":	'caVoidListGrid11',
              alignment: 'center',
              dataField: 'partStdCost',
              caption:   lang['PART_STANDARD_COST']
          },
          {
				"id":	'caVoidListGrid12',
              alignment: 'center',
              dataField: 'caQtyNc',
              caption:   lang['QUANTITY_NONCONFORMING']
          },
          {
				"id":	'caVoidListGrid13',
              alignment: 'center',
              dataField: 'caLotQty',
              caption:   lang['LOT_QUANTITY']
          },
          {
				"id":	'caVoidListGrid14',
              alignment: 'center',
              dataField: 'caQtyInsp',
              caption:   lang['QUANTITY_INSPECTED']
          },
          {
				"id":	'caVoidListGrid15',
              alignment: 'center',
              dataField: 'caDateCreat',
              caption:   lang['DATE_CREATED'],
              dataType:  'date'
          },
          {
				"id":	'caVoidListGrid16',
              alignment: 'center',
              dataField: 'caPo',
              caption:   lang['PO_NUMBER']
          },
          {
				"id":	'caVoidListGrid17',
              alignment: 'center',
              dataField: 'caLn',
              caption:   lang['PO_LINE_NUMBER']
          },
          {
				"id":	'caVoidListGrid18',
              alignment: 'center',
              dataField: 'caInspector',
              caption:   lang['INSPECTED_BY']
          },
          {
				"id":	'caVoidListGrid19',
              alignment: 'center',
              dataField: 'caSupPn',
              caption:   lang['SUPPLIER_PART_NUMBER']
          },
          {
				"id":	'caVoidListGrid20',
              alignment: 'center',
              dataField: 'caDrawNum',
              caption:   lang['DRAWING_NUMBER']
          },
          {
				"id":	'caVoidListGrid21',
              alignment: 'center',
              dataField: 'caDrawRev',
              caption:   lang['DRAWING_REVISION']
          },
          {
				"id":	'caVoidListGrid22',
              alignment: 'center',
              dataField: 'customerDueDate',
              caption:   lang['DATE_RESPONSE_DUE'],
              dataType:  'date'
          },
          {
				"id":	'caVoidListGrid23',
              alignment: 'center',
              dataField: 'caDateEff',
              caption:   lang['DATE_EFFECTIVE'],
              dataType:  'date'
          },
          {
				"id":	'caVoidListGrid24',
              alignment: 'center',
              dataField: 'caFlwActionDue',
              caption:   lang['DATE_ACTION_DUE'],
              dataType:  'date'
          },
          {
				"id":	'caVoidListGrid25',
              alignment: 'center',
              dataField: 'caType',
              caption:   lang['CA_TYPE']
          },
          {
				"id":	'caVoidListGrid26',
              alignment: 'center',
              dataField: 'caBuyer',
              caption:   lang['BUYER']
          },
          {
				"id":	'caVoidListGrid27',
              alignment: 'center',
              dataField: 'caCommodity',
              caption:   lang['COMMODITY_CODE']
          },
          {
				"id":	'caVoidListGrid28',
              alignment: 'center',
              dataField: 'caContract',
              caption:   lang['CONTRACT']
          },
          {
				"id":	'caVoidListGrid29',
              alignment: 'center',
              dataField: 'caProject',
              caption:   lang['PROJECT']
          },
          {
				"id":	'caVoidListGrid30',
              alignment: 'center',
              dataField: 'caPriority',
              caption:   lang['PRIORITY']
          },
          {
				"id":	'caVoidListGrid31',
              alignment: 'center',
              dataField: 'caActionBy',
              caption:   lang['ACTION_BY']
          },
          {
				"id":	'caVoidListGrid32',
              alignment: 'center',
              dataField: 'caEffectivity',
              caption:   lang['EFFECTIVITY']
          },
          {
				"id":	'caVoidListGrid33',
              alignment: 'center',
              dataField: 'caEffectUnit',
              caption:   lang['UNIT_EFFECTIVE']
          },
          {
				"id":	'caVoidListGrid34',
              alignment: 'center',
              dataField: 'caEffectQty',
              caption:   lang['QUANTITY_EFFECTIVE']
          },
          {
				"id":	'caVoidListGrid35',
              alignment: 'center',
              dataField: 'caReinOh',
              caption:   lang['REINSPECT_ON_HAND']
          },
          {
				"id":	'caVoidListGrid36',
              alignment: 'center',
              dataField: 'caReinAcc',
              caption:   lang['REINSPECT_ACCEPTABLE']
          },
          {
				"id":	'caVoidListGrid37',
              alignment: 'center',
              dataField: 'caReinDiscr',
              caption:   lang['REINSPECT_DISCREPANT']
          },
          {
				"id":	'caVoidListGrid38',
              alignment:          'center',
              dataField:          'caFlwOk',
              caption:            lang['VERIFIED'],
              dataType:           'boolean',
              calculateCellValue: function (data) {
                  let cellvalue = (data.caFlwOk == 'T' || data.caFlwOk == true) ? true : false;
                  return cellvalue;
              }
          },
          {
              alignment: 'center',
              dataField: 'caFlwDate',
              caption:   lang['DATE_VERIFIED'],
              dataType:  'date'
          },
          {
              alignment: 'center',
              dataField: 'caFlwWho',
              caption:   lang['VERIFIED_BY']
          },
          {
              alignment: 'center',
              dataField: 'caExtension',
              caption:   lang['DATE_EXTENDED'],
              dataType:  'date'
          },
          {
              alignment: 'center',
              dataField: 'caFactoryCode',
              caption:   lang['FACTORY_CODE']
          },
          {
              alignment: 'center',
              dataField: 'caLocation',
              caption:   lang['LOCATION_CODE']
          },
          {
              alignment: 'center',
              dataField: 'caPnRev',
              caption:   lang['PART_REVISION']
          },
          {
              alignment: 'center',
              dataField: 'caProgramcode',
              caption:   lang['PROGRAM_CODE']
          },
          {
              alignment: 'center',
              dataField: 'caRev',
              caption:   lang['REVISION']
          },
          {
              alignment: 'center',
              dataField: 'modLinkFrom',
              caption:   lang['LINKED_MODULE']
          },
          {
              alignment: 'center',
              dataField: 'modLinkSn',
              caption:   lang['LINKED_SEQUENCE_NUMBER']
          },
          {
              alignment: 'center',
              dataField: 'whoModified',
              caption:   lang['REVISED_BY']
          },
          {
              alignment: 'center',
              dataField: 'dateModified',
              caption:   lang['DATE_REVISED'],
              dataType:  'date'
          },
      ];
        return columns;
    }
}

