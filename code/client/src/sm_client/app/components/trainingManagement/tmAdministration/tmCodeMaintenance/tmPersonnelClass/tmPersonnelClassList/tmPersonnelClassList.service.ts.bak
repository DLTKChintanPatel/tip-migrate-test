import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
  })
  export class TmPersonnelClassListService {
 
    constructor() {
    }
    getListGridColumns(lang: Map<string, string>) {
      let columns : Array<TipGridColumn> = [
        {
				"id":	'tmPersonnelClassListGrid1',
            "alignment": 'center',
            "dataField": 'personnelClass',
            "caption":   lang["PERSONNEL_CLASS"]
        },
        {
				"id":	'tmPersonnelClassListGrid2',
            "alignment": 'center',
            "dataField": 'personnelClassDesc',
            "caption":   lang["DESCRIPTION"]
        },
        {
				"id":	'tmPersonnelClassListGrid3',
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang["BUSINESS_UNIT"]
        },
        {
				"id":	'tmPersonnelClassListGrid4',
            "alignment": 'center',
            "dataField": 'revisedBy',
            "caption":   lang["REVISED_BY"]
        },
        {
				"id":	'tmPersonnelClassListGrid5',
            "alignment": 'center',
            "dataType":  'date',
            "caption":   lang["DATE_REVISED"],
            "dataField": 'dateRevised',
            "format":    'MM/dd/yyyy HH:mm:ss',
        }
      ];
      return columns;
  }
}
