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
				"id":	'dmTaskPlanTemplateListGrid1',
                "alignment": 'center',
                "dataField": 'templateName',
                "caption":   lang['TASK_PLAN_TEMPLATE_NAME']
            },
            {
				"id":	'dmTaskPlanTemplateListGrid2',
                "alignment": 'center',
                "dataField": 'templateDesc',
                "caption":   lang['DESCRIPTION']
            },
            {
				"id":	'dmTaskPlanTemplateListGrid3',
                "alignment":          'center',
                "dataField":          'appliesToDM',
                "caption":            lang['APPLIES_TO_DM'],
            },
            {
				"id":	'dmTaskPlanTemplateListGrid4',
                "alignment":          'center',
                "dataField":          'appliesToAPQ',
                "caption":            lang['APPLIES_TO_APQ'],
            },
            {
				"id":	'dmTaskPlanTemplateListGrid5',
                "alignment":          'center',
                "dataField":          'appliesToCM',
                "caption":            lang['APPLIES_TO_CM'],
            },
            {
				"id":	'dmTaskPlanTemplateListGrid6',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            },
        ]
        return columns;
    }
}

