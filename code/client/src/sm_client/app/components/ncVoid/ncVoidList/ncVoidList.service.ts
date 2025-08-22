// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class NcVoidListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
				"id":	'ncVoidListGrid1',
              alignment: 'center',
              dataField: 'ncnumber',
              caption: lang['NCNUMBER']
          },
          {
				"id":	'ncVoidListGrid2',
              alignment: 'center',
              dataField: 'ncRev',
              caption: lang['REVISION']
          },
          {
				"id":	'ncVoidListGrid3',
              alignment: 'center',
              dataField: 'ncPn',
              caption: lang['PART_NUMBER']
          },
          {
				"id":	'ncVoidListGrid4',
              alignment: 'center',
              dataField: 'ncStatus',
              caption: lang['STATUS']
          },
          {
				"id":	'ncVoidListGrid5',
              alignment: 'center',
              dataField: 'workOrder',
              caption: lang['WORK_ORDER']
          },
          {
				"id":	'ncVoidListGrid6',
              alignment: 'center',
              dataField: 'ncRecNum',
              caption: lang['RECEIVER_NUMBER']
          },
          {
				"id":	'ncVoidListGrid7',
              alignment: 'center',
              dataField: 'ncPo',
              caption: lang['PO_NUMBER']
          },
          {
				"id":	'ncVoidListGrid8',
              alignment: 'center',
              dataField: 'ncLn',
              caption: lang['PO_LINE']
          },
          {
				"id":	'ncVoidListGrid9',
              alignment: 'center',
              dataField: 'ncSupplier',
              caption: lang['SUPPLIER']
          },
          {
                "id":	'ncVoidListGrid10',
            alignment: 'center',
            dataField: 'ncWhoResp',
            caption: lang['ASSIGNED_TO']
        }
      ];
        return columns;
    }
}

