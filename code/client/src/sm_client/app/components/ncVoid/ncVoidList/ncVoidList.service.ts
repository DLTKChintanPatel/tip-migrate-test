// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from '../../tipBasicComponents/grid/grid.types';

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
              alignment: 'center',
              dataField: 'ncnumber',
              caption: lang['NCNUMBER']
          },
          {
              alignment: 'center',
              dataField: 'ncRev',
              caption: lang['REVISION']
          },
          {
              alignment: 'center',
              dataField: 'ncPn',
              caption: lang['PART_NUMBER']
          },
          {
              alignment: 'center',
              dataField: 'ncStatus',
              caption: lang['STATUS']
          },
          {
              alignment: 'center',
              dataField: 'workOrder',
              caption: lang['WORK_ORDER']
          },
          {
              alignment: 'center',
              dataField: 'ncRecNum',
              caption: lang['RECEIVER_NUMBER']
          },
          {
              alignment: 'center',
              dataField: 'ncPo',
              caption: lang['PO_NUMBER']
          },
          {
              alignment: 'center',
              dataField: 'ncLn',
              caption: lang['PO_LINE']
          },
          {
              alignment: 'center',
              dataField: 'ncSupplier',
              caption: lang['SUPPLIER']
          }
      ];
        return columns;
    }
}

