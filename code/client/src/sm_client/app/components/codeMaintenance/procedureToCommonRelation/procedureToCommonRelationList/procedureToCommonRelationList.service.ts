// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class ProcedureToCommonRelationListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
              "alignment": 'center',
              "dataField": 'commRefNum',
              "caption":   lang['PROCEDURE_CODE']
          },
          {
              "alignment": 'center',
              "dataField": 'commDesc',
              "caption":   lang['DESCRIPTION']
          },
          {
              "alignment": 'center',
              "dataField": 'appliesToCalibration',
              "caption":   lang['APPLIES_TO_CALIBRATION']
          },
          {
              "alignment": 'center',
              "dataField": 'appliesToPm',
              "caption":   lang['APPLIES_TO_PREVENTIVE_MAINTENANCE']
          },
          {
              "alignment": 'center',
              "dataField": 'businessUnit',
              "caption":   lang['BUSINESS_UNIT']
          }
        ]
        return columns;
    }
}

