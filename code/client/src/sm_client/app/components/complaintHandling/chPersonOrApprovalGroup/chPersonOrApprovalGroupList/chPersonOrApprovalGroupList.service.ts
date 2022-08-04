// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';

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
              alignment: 'center',
              dataField: 'loginid',
              caption: lang['LOGIN_ID']
          },
          {            
              alignment: 'center',
              dataField: 'lastname',
              caption: lang['LAST_NAME']
          },
          {            
              alignment: 'center',
              dataField: 'firstname',
              caption: lang['FIRST_NAME']
          },
          {
              alignment: 'center',
              dataField: 'deptCode',
              caption: lang['DEPARTMENT_CODE']
          },
          {
              alignment: 'center',
              dataField: 'deptName',
              caption: lang['DEPARTMENT_NAME']
          },
          {
              alignment: 'center',
              dataField: 'deptNumber',
              caption: lang['DEPARTMENT_NUMBER']
          },
          {            
              alignment: 'center',
              dataField: 'phone',
              caption: lang['PHONE_NUMBER']
          },
          {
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
              alignment: 'center',
              dataField: 'approvalGroup',
              caption: lang['APPROVAL_GROUP']
          },
          {            
              alignment: 'center',
              dataField: 'groupName',
              caption: lang['DESCRIPTION']
          },
          {            
              alignment: 'center',
              dataField: 'loginid',
              caption: lang['CH_ESCALATION_EMAIL_USER']
          },
          {            
              alignment: 'center',
              dataField: 'businessUnit',
              caption: lang['BUSINESS_UNIT']
          }
      ]
      return columns;

  }


}
