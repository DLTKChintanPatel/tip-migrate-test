// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class ChVoidComplaintListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [{
          alignment: 'center',
          dataField: 'chnumber',
          caption: lang['CH_NUMBER']
      },
      {
				"id":	'chVoidComplaintListGrid1',
          alignment: 'center',
          dataField: 'chLetter',
          caption: lang['CH_LETTER']
      },
      {
				"id":	'chVoidComplaintListGrid2',
          alignment: 'center',
          dataField: 'sourceCode',
          caption: lang['SOURCE']
      },
      {
				"id":	'chVoidComplaintListGrid3',
          alignment: 'center',
          dataField: 'customerNumber',
          caption: lang['CUSTOMER']
      },
      {
				"id":	'chVoidComplaintListGrid4',
          alignment: 'center',
          dataField: 'customerType',
          caption: lang['CUSTOMER_TYPE']
      },
      {
				"id":	'chVoidComplaintListGrid5',
          alignment: 'center',
          dataField: 'partNumber',
          caption: lang['PART_NUMBER']
      },
      {
				"id":	'chVoidComplaintListGrid6',
          alignment: 'center',
          dataField: 'productModelNum',
          caption: lang['MODEL_NUMBER']
      },
      {
				"id":	'chVoidComplaintListGrid7',
          alignment: 'center',
          dataField: 'lotNumber',
          caption: lang['LOT_CODE']
      },
      {
				"id":	'chVoidComplaintListGrid8',
          alignment: 'center',
          dataField: 'serialNum',
          caption: lang['SERIAL_NUMBER']
      },
      {
				"id":	'chVoidComplaintListGrid9',
          alignment: 'center',
          dataField: 'chDateAware',
          caption: lang['DATE_AWARE']
      },
      {
				"id":	'chVoidComplaintListGrid10',
          alignment: 'center',
          dataField: ' dateOfIncident',
          caption: lang['DATE_OF_INCIDENT']
      },
      {
				"id":	'chVoidComplaintListGrid11',
          alignment: 'center',
          dataField: 'ncsn',
          caption: lang['NC_NUMBER']
      },
  ]
        return columns;
    }
}

