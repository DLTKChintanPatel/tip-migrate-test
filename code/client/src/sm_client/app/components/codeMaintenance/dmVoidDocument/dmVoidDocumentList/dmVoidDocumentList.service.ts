// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class DmVoidDocumentListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
				"id":	'dmVoidDocumentListGrid1',
              alignment: 'center',
              dataField: 'dmsn',
              caption:   lang['DM_NUMBER'],
          },
          {
				"id":	'dmVoidDocumentListGrid2',
              alignment: 'center',
              dataField: 'docTitle',
              caption:   lang['TITLE'],
          },
          {
				"id":	'dmVoidDocumentListGrid3',
              alignment: 'center',
              dataField: 'dmReferenceDoc',
              caption:   lang['DOCUMENT'],
          },
          {
				"id":	'dmVoidDocumentListGrid4',
              alignment: 'center',
              dataField: 'documentIdentifier',
              caption:   lang['IDENTIFIER'],
          },
          {
				"id":	'dmVoidDocumentListGrid5',
              alignment: 'center',
              dataField: 'docAuthor',
              caption:   lang['AUTHOR'],
          },
          {
				"id":	'dmVoidDocumentListGrid6',
              alignment: 'center',
              dataField: 'owner',
              caption:   lang['OWNER'],
          },
          {
				"id":	'dmVoidDocumentListGrid7',
              alignment: 'center',
              dataField: 'dmTypeCode',
              caption:   lang['DM_TYPE_CODE'],
          },
          {
				"id":	'dmVoidDocumentListGrid8',
              alignment: 'center',
              dataField: 'deptNumber',
              caption:   lang['DEPARTMENT_NUMBER'],
          },
          {
				"id":	'dmVoidDocumentListGrid9',
              alignment: 'center',
              dataField: 'businessUnit',
              caption:   lang['BUSINESS_UNIT'],
          },

      ];
        return columns;
    }
}

