'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class EndUsePartModelListService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getListGridColumns(lang) {
      let columns:TipGridColumn[] = [
          {
              "alignment": 'center',
              "dataField": 'actionCode',
              "caption":   lang.ACTION_CODE
          },
          {
              "alignment": 'center',
              "dataField": 'actionCodeDesc',
              "caption":   lang.DESCRIPTION
          },
          {
              "alignment":          'center',
              "dataField":          'isReplacementAction',
              "caption":            lang.REPLACEMENT_ACTION,
              "dataType":           'boolean',
              "calculateCellValue": (data) => data.isReplacementAction === 'T'
          },
          {
              "alignment": 'center',
              "dataField": 'businessUnit',
              "caption":   lang.BUSINESS_UNIT
          },
          {
              "alignment": 'center',
              "dataField": 'revisedBy',
              "caption":   lang.REVISED_BY
          },
          {
              "alignment": 'center',
              "dataType":  'date',
              "dataField": 'dateRevised',
              "format":    'MM/dd/yyyy HH:mm:ss',
              "caption":   lang.DATE_REVISED
          }
      ];
      return columns;
  }
}
