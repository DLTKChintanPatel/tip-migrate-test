'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class DefectLocationToDefectRelationListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
          {
				"id":	'defectLocationToDefectRelationListGrid1',
            "alignment": 'center',
            "dataField": 'defectLocation',
            "caption":   lang["DEFECT_LOCATION"]
          },
          {
				"id":	'defectLocationToDefectRelationListGrid2',
              "alignment": 'center',
              "dataField": 'defectLocDesc',
              "caption":   lang["DESCRIPTION"]
          },
          {
				"id":	'defectLocationToDefectRelationListGrid3',
              "alignment": 'center',
              "dataField": 'businessUnit',
              "caption":   lang["BUSINESS_UNIT"]
          }
        ];
        return columns;
    }
}

