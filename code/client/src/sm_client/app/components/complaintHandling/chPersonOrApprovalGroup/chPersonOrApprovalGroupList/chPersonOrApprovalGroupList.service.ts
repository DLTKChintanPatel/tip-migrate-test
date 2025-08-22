// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class ChPersonOrApprovalGroupListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>, screenName: string) {
        if(screenName == 'P') {
          return this.getPersonListGridColumns(lang);
        } else {
          return this.getApprovalGroupListGridColumns(lang);
        }
    }

    getPersonListGridColumns(lang: Map<string, string>) {
         let columns : Array<TipGridColumn> = [
          {            
				"id":	'chPersonOrApprovalGroupListGrid1',
              alignment: 'center',
              dataField: 'loginid',
              caption: lang['LOGIN_ID']
          },
          {            
				"id":	'chPersonOrApprovalGroupListGrid2',
              alignment: 'center',
              dataField: 'lastname',
              caption: lang['LAST_NAME']
          },
          {            
				"id":	'chPersonOrApprovalGroupListGrid3',
              alignment: 'center',
              dataField: 'firstname',
              caption: lang['FIRST_NAME']
          },
          {
				"id":	'chPersonOrApprovalGroupListGrid4',
              alignment: 'center',
              dataField: 'deptCode',
              caption: lang['DEPARTMENT_CODE']
          },
          {
				"id":	'chPersonOrApprovalGroupListGrid5',
              alignment: 'center',
              dataField: 'deptName',
              caption: lang['DEPARTMENT_NAME']
          },
          {
				"id":	'chPersonOrApprovalGroupListGrid6',
              alignment: 'center',
              dataField: 'deptNumber',
              caption: lang['DEPARTMENT_NUMBER']
          },
          {            
				"id":	'chPersonOrApprovalGroupListGrid7',
              alignment: 'center',
              dataField: 'phone',
              caption: lang['PHONE_NUMBER']
          },
          {
				"id":	'chPersonOrApprovalGroupListGrid8',
              alignment: 'center',
              dataField: 'businessUnit',
              caption: lang['BUSINESS_UNIT']
          }
      ]
      return columns;
  }

  getApprovalGroupListGridColumns(lang: Map<string,string>) {
      let columns : Array<TipGridColumn> = [
          {            
				"id":	'chPersonOrApprovalGroupListGrid9',
              alignment: 'center',
              dataField: 'approvalGroup',
              caption: lang['APPROVAL_GROUP']
          },
          {            
				"id":	'chPersonOrApprovalGroupListGrid10',
              alignment: 'center',
              dataField: 'groupName',
              caption: lang['DESCRIPTION']
          },
          {            
				"id":	'chPersonOrApprovalGroupListGrid11',
              alignment: 'center',
              dataField: 'loginid',
              caption: lang['CH_ESCALATION_EMAIL_USER']
          },
          {            
				"id":	'chPersonOrApprovalGroupListGrid12',
              alignment: 'center',
              dataField: 'businessUnit',
              caption: lang['BUSINESS_UNIT']
          }
      ]
      return columns;

  }

}
