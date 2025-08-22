import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
  })
  export class PlanningTypeListService {
 
    constructor() {
    }
  
    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'planningTypeListGrid1',
                "alignment": 'center',
                "dataField": 'planningType',
                "caption":   lang["PLANNING_TYPE"]
            },
            {
				"id":	'planningTypeListGrid2',
                "alignment": 'center',
                "dataField": 'planningDesc',
                "caption":   lang["DESCRIPTION"]
            },
            {
				"id":	'planningTypeListGrid3',
                "alignment": 'center',
                "dataField": 'isDefault',
                "caption":   lang["DEFAULT"]
            },
            {
				"id":	'planningTypeListGrid4',
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang["REVISED_BY"]
            },
            {
				"id":	'planningTypeListGrid5',
                "alignment": 'center',
                "dataField": 'dateModifiedValue',
                "caption":   lang["DATE_REVISED"]
            },
            {
				"id":	'planningTypeListGrid6',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            },
        ];
        return columns;
    }
}
