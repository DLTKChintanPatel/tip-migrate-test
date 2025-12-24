'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class TmJobToSkillListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
				"id":	'tmJobToSkillListGrid1',
            alignment: 'center',
            dataField: 'jobCode',
            caption: lang["JOB_CODE"]
        },
        {
				"id":	'tmJobToSkillListGrid2',
            alignment: 'center',
            dataField: 'jobCodeDesc',
            caption: lang["DESCRIPTION"]
        },
        {
				"id":	'tmJobToSkillListGrid3',
            alignment: 'center',
            dataField: 'businessUnit',
            caption: lang["BUSINESS_UNIT"]
        }]
        return columns;
    }
}

