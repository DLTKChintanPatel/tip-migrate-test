'use strict';
import { Injectable } from '@angular/core';
import {TipGridColumn} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
  providedIn: 'root',
})

export class ProjectToProgramRelationListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
          {
				"id":	'projectToProgramRelationListGrid1',
            "alignment": 'center',
            "dataField": 'project',
            "caption":   lang['PROJECT']
        },
        {
				"id":	'projectToProgramRelationListGrid2',
            "alignment": 'center',
            "dataField": 'projectDesc',
            "caption":   lang['DESCRIPTION']
        },
        {
				"id":	'projectToProgramRelationListGrid3',
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang['BUSINESS_UNIT']
        }
        ]
        return columns;
    }
}

