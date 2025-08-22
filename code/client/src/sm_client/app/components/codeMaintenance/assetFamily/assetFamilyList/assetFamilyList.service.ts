// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class AssetFamilyListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
				"id":	'assetFamilyListGrid1',
              alignment: 'center',
              dataField: 'toolFamily',
              caption:   lang['ASSET_FAMILY']
          },
          {
				"id":	'assetFamilyListGrid2',
              alignment: 'center',
              dataField: 'toolFamilyDesc',
              caption:   lang['DESCRIPTION']
          },
          {
				"id":	'assetFamilyListGrid3',
              alignment: 'center',
              dataField: 'revision',
              caption:   lang['REVISION']
          },
          {
				"id":	'assetFamilyListGrid4',
              alignment: 'center',
              dataField: 'dateModified',
              caption:   lang['DATE_REVISED'],
              dataType:  'datetime'
          },
          {
				"id":	'assetFamilyListGrid5',
              alignment: 'center',
              dataField: 'whoModified',
              caption:   lang['REVISED_BY'],
          },
          {
				"id":	'assetFamilyListGrid6',
              alignment: 'center',
              dataField: 'businessUnit',
              caption:   lang['BUSINESS_UNIT'],
          }
      ];
        return columns;
    }
}

