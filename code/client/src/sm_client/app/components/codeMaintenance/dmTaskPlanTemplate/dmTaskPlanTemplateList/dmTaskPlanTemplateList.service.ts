'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})
export class DmTaskPlanTemplateListService {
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
                "alignment":          'center',
                "dataField":          'appliesToDM',
                "caption":            lang['APPLIES_TO_DM'],
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToAPQ',
                "caption":            lang['APPLIES_TO_APQ'],
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToCM',
                "caption":            lang['APPLIES_TO_CM'],
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            },
        ]
        return columns;
    }
}

