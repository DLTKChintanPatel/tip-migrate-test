// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class ProcedureToCommonRelationListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
          {
				"id":	'procedureToCommonRelationListGrid1',
              "alignment": 'center',
              "dataField": 'commRefNum',
              "caption":   lang['PROCEDURE_CODE']
          },
          {
				"id":	'procedureToCommonRelationListGrid2',
              "alignment": 'center',
              "dataField": 'commDesc',
              "caption":   lang['DESCRIPTION']
          },
          {
				"id":	'procedureToCommonRelationListGrid3',
              "alignment": 'center',
              "dataField": 'appliesToCalibration',
              "caption":   lang['APPLIES_TO_CALIBRATION']
          },
          {
				"id":	'procedureToCommonRelationListGrid4',
              "alignment": 'center',
              "dataField": 'appliesToPm',
              "caption":   lang['APPLIES_TO_PREVENTIVE_MAINTENANCE']
          },
          {
				"id":	'procedureToCommonRelationListGrid5',
              "alignment": 'center',
              "dataField": 'businessUnit',
              "caption":   lang['BUSINESS_UNIT']
          }
        ]
        return columns;
    }
}

