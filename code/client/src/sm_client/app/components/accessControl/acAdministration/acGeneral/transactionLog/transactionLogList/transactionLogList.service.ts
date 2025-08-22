// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class TransactionLogListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
				"id":	'transactionLogListGrid1',
              alignment: 'center',
              dataField: 'connectionIp',
              caption:   lang['REMOTE_IP']
          },
          {
				"id":	'transactionLogListGrid2',
              alignment: 'center',
              dataField: 'transactDate',
              caption:   lang['TRANSACT_DATE'],
              dataType:  'date'
          },
          {
				"id":	'transactionLogListGrid3',
              alignment: 'center',
              dataField: 'loginId',
              caption:   lang['LOGIN_ID']
          },
          {
				"id":	'transactionLogListGrid4',
              alignment: 'center',
              dataField: 'vNumber',
              caption:   lang['TRANSACTION_VENDOR']
          },
          {
				"id":	'transactionLogListGrid5',
              alignment: 'center',
              dataField: 'siteCode',
              caption:   lang['SITE_CODE']
          },
          {
				"id":	'transactionLogListGrid6',
              alignment: 'center',
              dataField: 'businessUnit',
              caption:   lang['BUSINESS_UNIT']
          },
          {
				"id":	'transactionLogListGrid7',
              alignment: 'center',
              dataField: 'moduleType',
              caption:   lang['MODULE_CODE']
          },
          {
				"id":	'transactionLogListGrid8',
              alignment: 'center',
              dataField: 'sequenceNumber',
              caption:   lang['SEQUENCE']
          },
          {
				"id":	'transactionLogListGrid9',
              alignment: 'center',
              dataField: 'revision',
              caption:   lang['REVISION']
          },
          {
				"id":	'transactionLogListGrid10',
              alignment: 'center',
              dataField: 'poNumber',
              caption:   lang['PO_NUMBER']
          },
          {
				"id":	'transactionLogListGrid11',
              alignment: 'center',
              dataField: 'poLine',
              caption:   lang['PO_LINE_NUMBER']
          },
          {
				"id":	'transactionLogListGrid12',
              alignment: 'center',
              dataField: 'eventType',
              caption:   lang['EVENT_TYPE']
          },
          {
				"id":	'transactionLogListGrid13',
              alignment: 'center',
              dataField: 'form',
              caption:   lang['FORM']
          },
          {
				"id":	'transactionLogListGrid14',
              alignment: 'center',
              dataField: 'filename',
              caption:   lang['FILENAME']
          },
          {
				"id":	'transactionLogListGrid15',
              alignment: 'center',
              dataField: 'yearMonth',
              caption:   lang['YEAR_MONTH']
          },
          {
				"id":	'transactionLogListGrid16',
              alignment: 'center',
              dataField: 'atSn',
              caption:   lang['AT_SN']
          },
          {
				"id":	'transactionLogListGrid17',
              alignment: 'center',
              dataField: 'attachmentGrp',
              caption:   lang['ATTACH_GROUP']
          },
          {
				"id":	'transactionLogListGrid18',
              alignment: 'center',
              dataField: 'proprietary',
              caption:   lang['PROPRIETARY']
          },
          {
				"id":	'transactionLogListGrid19',
              alignment: 'center',
              dataField: 'exportLicense',
              caption:   lang['EXPORT_LICENSE']
          },
          {
				"id":	'transactionLogListGrid20',
              alignment: 'center',
              dataField: 'exportDateValid',
              caption:   lang['LICENSE_VALID_UNTIL']
          },
          {
				"id":	'transactionLogListGrid21',
              alignment: 'center',
              dataField: 'exportClassificationUs',
              caption:   lang['EXPORT_CLASSIFICATION_US']
          },
          {
				"id":	'transactionLogListGrid22',
              alignment: 'center',
              dataField: 'exportClassificationUk',
              caption:   lang['EXPORT_CLASSIFICATION_UK']
          },
          {
				"id":	'transactionLogListGrid23',
              alignment: 'center',
              dataField: 'userType',
              caption:   lang['USER_TYPE']
          },
          {
				"id":	'transactionLogListGrid24',
              alignment: 'center',
              dataField: 'transactId',
              caption:   lang['TRANSACT_ID']
          },
          {
				"id":	'transactionLogListGrid25',
              alignment:          'center',
              dataField:          'operation',
              caption:            lang['OPERATION'],
              calculateCellValue: function (data) {
                  let cellpos = (data.operation.lastIndexOf("."));
                  let cellvalue = (cellpos > 0) ? data.operation.substring(cellpos + 1, data.operation.length) : "";
                  return cellvalue;
              }
          },
          {
              alignment: 'center',
              dataField: 'request',
              caption:   lang['REQUEST']
          },
          {
              alignment: 'center',
              dataField: 'response',
              caption:   lang['RESPONSE']
          }
      ];
        return columns;
    }
}