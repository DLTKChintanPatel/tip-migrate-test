// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class StandardTextListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
				"id":	'standardTextListGrid1',
              "alignment": 'center',
              "dataField": 'shortDesc',
              "caption":   lang['DESCRIPTION']
          },
          {
				"id":	'standardTextListGrid2',
              "alignment": 'center',
              "dataField": 'whoModified',
              "caption":   lang['REVISED_BY']
          },
          {
				"id":	'standardTextListGrid3',
              "alignment": 'center',
              "dataField": 'dateModifiedText',
              "dataType":  'date',
              "caption":   lang['DATE_REVISED']
          },
          {
				"id":	'standardTextListGrid4',
              "alignment": 'center',
              "dataField": 'appliesToAmCriteria',
              "caption":   lang['APPLIES_TO_AM_CRITERIA_RESULTS_TEXT']
          },
          {
				"id":	'standardTextListGrid5',
              "alignment": 'center',
              "dataField": 'appliesToAmResult',
              "caption":   lang['APPLIES_TO_AM_RESULTS_TAB_REMARKS']
          },
          {
				"id":	'standardTextListGrid6',
              "alignment": 'center',
              "dataField": 'appliesToChProduct',
              "caption":   lang['APPLIES_TO_CH_PRODUCT_COMMENTS_TEXT']
          },
          {
				"id":	'standardTextListGrid7',
              "alignment": 'center',
              "dataField": 'appliesToChComplaint',
              "caption":   lang['APPLIES_TO_CH_COMPLAINT_EVENT_PROBLEM_DESCRIPTION_TEXT']
          },
          {
				"id":	'standardTextListGrid8',
              "alignment": 'center',
              "dataField": 'appliesToChEval',
              "caption":   lang['APPLIES_TO_CH_EVALUATION_COMMENTS_TEXT']
          },
          {
				"id":	'standardTextListGrid9',
              "alignment": 'center',
              "dataField": 'appliesToChCause',
              "caption":   lang['APPLIES_TO_CH_CAUSE_DESCRIPTION_TEXT']
          },
          {
				"id":	'standardTextListGrid10',
              "alignment": 'center',
              "dataField": 'appliesToChClose',
              "caption":   lang['APPLIES_TO_CH_CLOSE_COMMENTS_TEXT']
          },
          {
				"id":	'standardTextListGrid11',
              "alignment": 'center',
              "dataField": 'appliesToGtCriteria',
              "caption":   lang['APPLIES_TO_GT_CRITERIA_RESULTS_TEXT']
          },
          {
				"id":	'standardTextListGrid12',
              "alignment": 'center',
              "dataField": 'appliesToGtResult',
              "caption":   lang['APPLIES_TO_GT_RESULTS_TAB_REMARKS']
          },
          {
				"id":	'standardTextListGrid13',
              "alignment": 'center',
              "dataField": 'appliesToSnTestInsp',
              "caption":   lang['APPLIES_TO_SN_TEST_INSPECTION']
          },
          {
				"id":	'standardTextListGrid14',
              "alignment": 'center',
              "dataField": 'appliesToIpCriteria',
              "caption":   lang['APPLIES_TO_IP_CRITERIA_RESULTS_TEXT']
          },
          {
				"id":	'standardTextListGrid15',
              "alignment": 'center',
              "dataField": 'appliesToIpResult',
              "caption":   lang['APPLIES_TO_IP_RESULTS_TAB_REMARKS']
          },
          {
				"id":	'standardTextListGrid16',
              "alignment": 'center',
              "dataField": 'appliesToIpFaiScope',
              "caption":   lang['IP_FAI_SCOPE']
          },
          {
				"id":	'standardTextListGrid17',
              "alignment": 'center',
              "dataField": 'appliesToRiCriteria',
              "caption":   lang['APPLIES_TO_RI_CRITERIA_RESULTS_TEXT']
          },
          {
				"id":	'standardTextListGrid18',
              "alignment": 'center',
              "dataField": 'appliesToRiResult',
              "caption":   lang['APPLIES_TO_RI_RESULTS_TAB_REMARKS']
          },
          {
				"id":	'standardTextListGrid19',
              "alignment": 'center',
              "dataField": 'appliesToCaDiscrepancy',
              "caption":   lang['APPLIES_TO_CA_DISCREPANCY']
          },
          {
				"id":	'standardTextListGrid20',
              "alignment": 'center',
              "dataField": 'appliesToCaCause',
              "caption":   lang['APPLIES_TO_CA_CAUSE']
          },
          {
				"id":	'standardTextListGrid21',
              "alignment": 'center',
              "dataField": 'appliesToCaFollowup',
              "caption":   lang['APPLIES_TO_CA_FOLLOWUP']
          },
          {
				"id":	'standardTextListGrid22',
              "alignment": 'center',
              "dataField": 'businessUnit',
              "caption":   lang['BUSINESS_UNIT']
          }

      ];
        return columns;
    }
}

