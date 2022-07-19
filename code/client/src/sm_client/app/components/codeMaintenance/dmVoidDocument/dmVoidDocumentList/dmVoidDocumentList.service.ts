// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';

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
              alignment: 'center',
              dataField: 'dmsn',
              caption:   lang['DM_NUMBER'],
          },
          {
              alignment: 'center',
              dataField: 'docTitle',
              caption:   lang['TITLE'],
          },
          {
              alignment: 'center',
              dataField: 'dmReferenceDoc',
              caption:   lang['DOCUMENT'],
          },
          {
              alignment: 'center',
              dataField: 'documentIdentifier',
              caption:   lang['IDENTIFIER'],
          },
          {
              alignment: 'center',
              dataField: 'docAuthor',
              caption:   lang['AUTHOR'],
          },
          {
              alignment: 'center',
              dataField: 'owner',
              caption:   lang['OWNER'],
          },
          {
              alignment: 'center',
              dataField: 'dmTypeCode',
              caption:   lang['DM_TYPE_CODE'],
          },
          {
              alignment: 'center',
              dataField: 'deptNumber',
              caption:   lang['DEPARTMENT_NUMBER'],
          },
          {
              alignment: 'center',
              dataField: 'businessUnit',
              caption:   lang['BUSINESS_UNIT'],
          },

      ];
        return columns;
    }
}

