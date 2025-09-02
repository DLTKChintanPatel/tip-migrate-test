'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class TmSurveyFollowUpFreqListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
				"id":	'tmSurveyFollowUpFreqListGrid1',
            "alignment": 'center',
            "dataField": 'surveyFreq',
            "caption":   lang['SURVEY_FOLLOWUP_FREQUENCY']
        },
        {
				"id":	'tmSurveyFollowUpFreqListGrid2',
            "alignment": 'center',
            "dataField": 'surveyFreqDesc',
            "caption":   lang['DESCRIPTION']
        },
        {
				"id":	'tmSurveyFollowUpFreqListGrid3',
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang['BUSINESS_UNIT']
        },
        {
				"id":	'tmSurveyFollowUpFreqListGrid4',
            "alignment": 'center',
            "dataField": 'revisedBy',
            "caption":   lang['REVISED_BY']
        },
        {
				"id":	'tmSurveyFollowUpFreqListGrid5',
            "alignment": 'center',
            "dataType":  'date',
            "dataField": 'dateRevised',
            "format":    'MM/dd/yyyy HH:mm:ss',
            "caption":   lang['DATE_REVISED']
        }
        ]
        return columns;
    }
}

