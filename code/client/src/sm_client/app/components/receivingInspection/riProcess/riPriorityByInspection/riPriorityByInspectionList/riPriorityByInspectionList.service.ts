// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from '../../../../tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class RiPriorityByInspectionListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {            
              alignment: 'center',
              dataField: 'inspPriority',
              caption: lang['PRIORITY']
          },
          {            
              alignment: 'center',
              dataField: 'receiverNum',
              caption: lang['RECEIVER_NUMBER']
          },
          {            
              alignment: 'center',
              dataField: 'poNumber',
              caption: lang['PO_NUMBER'],
          },
          {            
              alignment: 'center',
              dataField: 'lineNumber',
              caption: lang['PO_LINE_NUMBER'],
          },
          {            
              alignment: 'center',
              dataField: 'lotQty',
              caption: lang['LOT_QUANTITY']
          },
          {            
              alignment: 'center',
              dataField: 'location',
              caption: lang['LOCATION_CODE']
          },
          {            
              alignment: 'center',
              dataField: 'partNumber',
              caption: lang['PART_NUMBER']
          },
          {            
              alignment: 'center',
              dataField: 'supplier',
              caption: lang['SUPPLIER']
          },
          {            
              alignment: 'center',
              dataField: 'supplierName',
              caption: lang['SUPPLIER_NAME']
          },
          {            
              alignment: 'center',
              dataField: 'dueDate',
              dataType : 'date',
              caption: lang['DATE_MRP_NEEDED']
          },
          {            
              alignment: 'center',
              dataField: 'dateRec',
              dataType : 'date',
              caption: lang['DATE_RECEIVED']
          },
          {            
              alignment: 'center',
              dataField: 'inspStatus',
              caption: lang['STATUS']
          },
          {            
              alignment: 'center',
              dataField: 'wdsProject',
              caption: lang['PROJECT']
          },
          {            
              alignment: 'center',
              dataField: 'siteCode',
              caption: lang['SITE_CODE']
          }
      ]
        return columns;
    }
}

