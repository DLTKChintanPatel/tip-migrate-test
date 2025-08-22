// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class MdTaskCodeListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [ {
          alignment: 'center',
          dataField: 'taskCode',
          caption:   lang['TASK_CODE']
      },
      {
				"id":	'mdTaskCodeListGrid1',
          alignment: 'center',
          dataField: 'taskDesc',
          caption:   lang['DESCRIPTION']
      },
      {
				"id":	'mdTaskCodeListGrid2',
          alignment: 'center',
          dataField: 'appliesToDM',
          caption:   lang['APPLIES_TO_DM']
      },
      {
				"id":	'mdTaskCodeListGrid3',
          alignment: 'center',
          dataField: 'appliesToAPQ',
          caption:   lang['APPLIES_TO_APQ']
      },
      {
				"id":	'mdTaskCodeListGrid4',
          alignment: 'center',
          dataField: 'appliesToCM',
          caption:   lang['APPLIES_TO_CM']
      },
      {
				"id":	'mdTaskCodeListGrid5',
          alignment:    'center',
          dataField:    'taskPlanCompletion',
          caption:      lang['TASK_COMPLETION'],
          cellTemplate: "taskPlanCompletionTemplate"
      },
      {
				"id":	'mdTaskCodeListGrid6',
          alignment: 'center',
          dataField: 'whoModified',
          caption:   lang['REVISED_BY']
      },
      {
				"id":	'mdTaskCodeListGrid7',
          alignment: 'center',
          dataType:  'date',
          dataField: 'dateModified',
          format:    'MM/dd/yyyy HH:mm:ss',
          caption:   lang['DATE_REVISED']
      },
      {
				"id":	'mdTaskCodeListGrid8',
          alignment: 'center',
          dataField: 'businessUnit',
          caption:   lang['BUSINESS_UNIT']
      },
      {
				"id":	'mdTaskCodeListGrid9',
          alignment: 'center',
          dataField: 'header',
          caption:   lang['HEADER']
      },
      {
				"id":	'mdTaskCodeListGrid10',
          alignment: 'center',
          dataField: 'riskAssesmentRequired',
          caption:   lang['RISK_ASSESMENT_REQUIRED']
      },
      {
				"id":	'mdTaskCodeListGrid11',
          alignment: 'center',
          dataField: 'alwScheduleStatImpactApq',
          caption:   lang['IMPACT_SCHEDULE_STATUS']
      },
      {
				"id":	'mdTaskCodeListGrid12',
          alignment:          'center',
          dataField:          'taskApprovalRequired',
          caption:            lang['TASK_APPROVAL_REQUIRED'],
          calculateCellValue: function ( data ) {
              let cellvalue = ( data.taskApprovalRequired == 'T' || data.taskApprovalRequired == true ) ? true : false;
              return cellvalue;
          },
          setCellValue: function ( rowData, value, currentRowData ) {
              var newValue = ( value == true ? 'T' : 'F' ) ;
              this.defaultSetCellValue( rowData, newValue, currentRowData );
          }
      }
      ];
        return columns;
    }
}

