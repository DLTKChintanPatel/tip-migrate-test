'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})
export class NcTaskPlanTemplateListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'templateName',
                "caption":   lang['TASK_PLAN_TEMPLATE_NAME']
            },
            {
                "alignment": 'center',
                "dataField": 'templateDesc',
                "caption":   lang['DESCRIPTION']
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['templateDesc']
            },
        ]
        return columns;
    }
}

