import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
  })
  export class TmJobTypeListService {
 
    constructor() {
    }
    getListGridColumns(lang: Map<string, string>) {
      let columns : Array<TipGridColumn> = [
          {
              "id":        'jcjobCode',
              "alignment": 'center',
              "dataField": 'jobCode',
              "caption":   lang["JOB_CODE"]
          },
          {
              "id":        'jcjobCodeDesc',
              "alignment": 'center',
              "dataField": 'jobCodeDesc',
              "caption":   lang["DESCRIPTION"]
          },
          {
              "id":        'jcbusinessUnit',
              "alignment": 'center',
              "dataField": 'businessUnit',
              "caption":   lang["BUSINESS_UNIT"]
          },
          {
              "id":        'jcrevisedBy',
              "alignment": 'center',
              "dataField": 'revisedBy',
              "caption":   lang["REVISED_BY"]
          },
          {
              "id":        'jcdateRevised',
              "alignment": 'center',
              "dataType":  'date',
              "dataField": 'dateRevised',
              "format":    'MM/dd/yyyy HH:mm:ss',
              "caption":   lang["DATE_REVISED"]
          }
      ];
      return columns;
  }
}
