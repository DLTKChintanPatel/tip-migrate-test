'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { EndUsePartModelLoginIdRelationListingRequestDTO } from 'src/sm_client/app/common/dataservice/dto/endUsePartModelLoginIdRelationListingRequestDTO.model';
import { FindFormLoginIdRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormLoginIdRequestDTO.model';
import { EndUsePartModelLoginIdRelationUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/endUsePartModelLoginIdRelationUpdateRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class EndUsePartModelLoginIdRelationService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getEndUsePartModelLoginIdRelationList(params : EndUsePartModelLoginIdRelationListingRequestDTO) {
    return this.angularDataService.getEndUsePartModelLoginIdRelationList(params).pipe(
      map(response => response.body)
    );
  }

  getLoginIdList(params : FindFormLoginIdRequestDTO) {
    return this.angularDataService.getLoginIdList(params).pipe(
      map(response => response.body)
    );
  }

  saveEndUsePartModelLoginIdRelation(params : EndUsePartModelLoginIdRelationUpdateRequestDTO) {
    return this.angularDataService.saveEndUsePartModelLoginIdRelation(params).pipe(
      map(response => response.body)
    );
  }

  getEndUsePartModelLoginIdRelationGridColumns(lang) {
      let columns:TipGridColumn[] = [
          {
              "allowEditing": true,
              "alignment":    'center',
              "dataField":    'loginId',
              "caption":      lang.LOGIN_ID,
              "cellTemplate": "loginIdViewTemplate",
              "editCellTemplate": "loginIdEditTemplate",
          },
          {
              "alignment":          'center',
              "dataField":          'emailRecipient',
              "dataType":           "boolean",
              "allowEditing":       true,
              "caption":            lang.EMAIL_ADDRESS,
              "calculateCellValue": function (data) {
                  let cellvalue = data.emailRecipient == 'T' ? true : false;
                  return cellvalue;
              },
             "setCellValue": function (rowData, value, currentRowData) {
                  var newValue = (value == true ? 'T' : 'F');
                  this.defaultSetCellValue(rowData, newValue, currentRowData);
              },
          },
          {
              "allowEditing": false,
              "alignment":    'center',
              "dataField":    'firstName',
              "caption":      lang.FIRST_NAME,
              "cssClass":     'readonly'
          },
          {
              "allowEditing": false,
              "alignment":    'center',
              "dataField":    'lastName',
              "caption":      lang.LAST_NAME,
              "cssClass":     'readonly'
          },
          {
              "allowEditing": false,
              "alignment":    'center',
              "dataField":    'phoneNumber',
              "caption":      lang.TELEPHONE_NUMBER,
              "cssClass":     'readonly'
          },
          {
              "allowEditing": false,
              "alignment":    'center',
              "dataField":    'departmentNumber',
              "caption":      lang.DEPARTMENT_NUMBER,
              "cssClass":     'readonly'
          },
          {
              "allowEditing": false,
              "alignment":    'center',
              "dataField":    'title',
              "caption":      lang.TITLE_OCCUPATION,
              "cssClass":     'readonly'
          },
          {
              "allowEditing": false,
              "alignment":    'center',
              "dataField":    'businessUnit',
              "caption":      lang.BUSINESS_UNIT,
              "cssClass":     'readonly'
          }
      ];
      return columns;
  }

}
