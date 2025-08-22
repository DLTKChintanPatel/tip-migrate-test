// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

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
				"id":	'riPriorityByInspectionListGrid1',
              alignment: 'center',
              dataField: 'inspPriority',
              caption: lang['PRIORITY']
          },
          {            
				"id":	'riPriorityByInspectionListGrid2',
              alignment: 'center',
              dataField: 'receiverNum',
              caption: lang['RECEIVER_NUMBER']
          },
          {            
				"id":	'riPriorityByInspectionListGrid3',
              alignment: 'center',
              dataField: 'poNumber',
              caption: lang['PO_NUMBER'],
          },
          {            
				"id":	'riPriorityByInspectionListGrid4',
              alignment: 'center',
              dataField: 'lineNumber',
              caption: lang['PO_LINE_NUMBER'],
          },
          {            
				"id":	'riPriorityByInspectionListGrid5',
              alignment: 'center',
              dataField: 'lotQty',
              caption: lang['LOT_QUANTITY']
          },
          {            
				"id":	'riPriorityByInspectionListGrid6',
              alignment: 'center',
              dataField: 'location',
              caption: lang['LOCATION_CODE']
          },
          {            
				"id":	'riPriorityByInspectionListGrid7',
              alignment: 'center',
              dataField: 'partNumber',
              caption: lang['PART_NUMBER']
          },
          {            
				"id":	'riPriorityByInspectionListGrid8',
              alignment: 'center',
              dataField: 'supplier',
              caption: lang['SUPPLIER']
          },
          {            
				"id":	'riPriorityByInspectionListGrid9',
              alignment: 'center',
              dataField: 'supplierName',
              caption: lang['SUPPLIER_NAME']
          },
          {            
				"id":	'riPriorityByInspectionListGrid10',
              alignment: 'center',
              dataField: 'dueDate',
              dataType : 'date',
              caption: lang['DATE_MRP_NEEDED']
          },
          {            
				"id":	'riPriorityByInspectionListGrid11',
              alignment: 'center',
              dataField: 'dateRec',
              dataType : 'date',
              caption: lang['DATE_RECEIVED']
          },
          {            
				"id":	'riPriorityByInspectionListGrid12',
              alignment: 'center',
              dataField: 'inspStatus',
              caption: lang['STATUS']
          },
          {            
				"id":	'riPriorityByInspectionListGrid13',
              alignment: 'center',
              dataField: 'wdsProject',
              caption: lang['PROJECT']
          },
          {            
				"id":	'riPriorityByInspectionListGrid14',
              alignment: 'center',
              dataField: 'siteCode',
              caption: lang['SITE_CODE']
          }
      ]
        return columns;
    }
}

