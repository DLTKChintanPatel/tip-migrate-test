// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from '../../../../../tipBasicComponents/grid/grid.types';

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
          alignment: 'center',
          dataField: 'chLetter',
          caption: lang['CH_LETTER']
      },
      {
          alignment: 'center',
          dataField: 'sourceCode',
          caption: lang['SOURCE']
      },
      {
          alignment: 'center',
          dataField: 'customerNumber',
          caption: lang['CUSTOMER']
      },
      {
          alignment: 'center',
          dataField: 'customerType',
          caption: lang['CUSTOMER_TYPE']
      },
      {
          alignment: 'center',
          dataField: 'partNumber',
          caption: lang['PART_NUMBER']
      },
      {
          alignment: 'center',
          dataField: 'productModelNum',
          caption: lang['MODEL_NUMBER']
      },
      {
          alignment: 'center',
          dataField: 'lotNumber',
          caption: lang['LOT_CODE']
      },
      {
          alignment: 'center',
          dataField: 'serialNum',
          caption: lang['SERIAL_NUMBER']
      },
      {
          alignment: 'center',
          dataField: 'chDateAware',
          caption: lang['DATE_AWARE']
      },
      {
          alignment: 'center',
          dataField: ' dateOfIncident',
          caption: lang['DATE_OF_INCIDENT']
      },
      {
          alignment: 'center',
          dataField: 'ncsn',
          caption: lang['NC_NUMBER']
      },
  ]
        return columns;
    }
}

