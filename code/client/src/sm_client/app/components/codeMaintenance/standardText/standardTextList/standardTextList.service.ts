// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';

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
              "alignment": 'center',
              "dataField": 'shortDesc',
              "caption":   lang['DESCRIPTION']
          },
          {
              "alignment": 'center',
              "dataField": 'whoModified',
              "caption":   lang['REVISED_BY']
          },
          {
              "alignment": 'center',
              "dataField": 'dateModifiedText',
              "dataType":  'date',
              "caption":   lang['DATE_REVISED']
          },
          {
              "alignment": 'center',
              "dataField": 'appliesToAmCriteria',
              "caption":   lang['APPLIES_TO_AM_CRITERIA_RESULTS_TEXT']
          },
          {
              "alignment": 'center',
              "dataField": 'appliesToAmResult',
              "caption":   lang['APPLIES_TO_AM_RESULTS_TAB_REMARKS']
          },
          {
              "alignment": 'center',
              "dataField": 'appliesToChProduct',
              "caption":   lang['APPLIES_TO_CH_PRODUCT_COMMENTS_TEXT']
          },
          {
              "alignment": 'center',
              "dataField": 'appliesToChComplaint',
              "caption":   lang['APPLIES_TO_CH_COMPLAINT_EVENT_PROBLEM_DESCRIPTION_TEXT']
          },
          {
              "alignment": 'center',
              "dataField": 'appliesToChEval',
              "caption":   lang['APPLIES_TO_CH_EVALUATION_COMMENTS_TEXT']
          },
          {
              "alignment": 'center',
              "dataField": 'appliesToChCause',
              "caption":   lang['APPLIES_TO_CH_CAUSE_DESCRIPTION_TEXT']
          },
          {
              "alignment": 'center',
              "dataField": 'appliesToChClose',
              "caption":   lang['APPLIES_TO_CH_CLOSE_COMMENTS_TEXT']
          },
          {
              "alignment": 'center',
              "dataField": 'appliesToGtCriteria',
              "caption":   lang['APPLIES_TO_GT_CRITERIA_RESULTS_TEXT']
          },
          {
              "alignment": 'center',
              "dataField": 'appliesToGtResult',
              "caption":   lang['APPLIES_TO_GT_RESULTS_TAB_REMARKS']
          },
          {
              "alignment": 'center',
              "dataField": 'appliesToSnTestInsp',
              "caption":   lang['APPLIES_TO_SN_TEST_INSPECTION']
          },
          {
              "alignment": 'center',
              "dataField": 'appliesToIpCriteria',
              "caption":   lang['APPLIES_TO_IP_CRITERIA_RESULTS_TEXT']
          },
          {
              "alignment": 'center',
              "dataField": 'appliesToIpResult',
              "caption":   lang['APPLIES_TO_IP_RESULTS_TAB_REMARKS']
          },
          {
              "alignment": 'center',
              "dataField": 'appliesToIpFaiScope',
              "caption":   lang['IP_FAI_SCOPE']
          },
          {
              "alignment": 'center',
              "dataField": 'appliesToRiCriteria',
              "caption":   lang['APPLIES_TO_RI_CRITERIA_RESULTS_TEXT']
          },
          {
              "alignment": 'center',
              "dataField": 'appliesToRiResult',
              "caption":   lang['APPLIES_TO_RI_RESULTS_TAB_REMARKS']
          },
          {
              "alignment": 'center',
              "dataField": 'appliesToCaDiscrepancy',
              "caption":   lang['APPLIES_TO_CA_DISCREPANCY']
          },
          {
              "alignment": 'center',
              "dataField": 'appliesToCaCause',
              "caption":   lang['APPLIES_TO_CA_CAUSE']
          },
          {
              "alignment": 'center',
              "dataField": 'appliesToCaFollowup',
              "caption":   lang['APPLIES_TO_CA_FOLLOWUP']
          },
          {
              "alignment": 'center',
              "dataField": 'businessUnit',
              "caption":   lang['BUSINESS_UNIT']
          }

      ];
        return columns;
    }
}

