'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class SurveyApprovalListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'surveyApprovalListGrid1',
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'appClass',
                "caption":      lang['SURVEY_APPROVAL_CLASS']
            },
            {
				"id":	'surveyApprovalListGrid2',
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'appDescription',
                "caption":      lang['DESCRIPTION']
            },
            {
				"id":	'surveyApprovalListGrid3',
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang['BUSINESS_UNIT']
            },
            {
				"id":	'surveyApprovalListGrid4',
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'dateRevised',
                "dataType":     'date',
                "caption":      lang['DATE_REVISED']
            },
            {
				"id":	'surveyApprovalListGrid5',
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'revisedBy',
                "caption":      lang['REVISED_BY'],
            }
        ];
        return columns;
    }
}

