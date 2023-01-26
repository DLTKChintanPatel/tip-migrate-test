// LINT_TAG 55E4FB13F6DF5415BBA4247F73243E321AD32FF67423B568CCA328ED6BA9D5CF
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})

export class AssetRepairListService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
      this.angularDataService = angularDataService;
    }

    getListGridColumns(lang: Map<string, string>) {
      let columns : Array<TipGridColumn> = [
          {
              "alignment": 'center',
              "dataField": 'toolNum',
              "caption":   lang["ASSET_NUMBER"]
          },
          {
              "alignment": 'center',
              "dataField": 'workOrder',
              "caption":   lang["WORK_ORDER"]

          },
          {
              "alignment": 'center',
              "dataField": 'repairStartDate',
              "caption":   lang["DATE_REPAIR_STARTED"],
              "dataType":  'date'
          },
          {
              "alignment": 'center',
              "dataField": 'repairHrs',
              "caption":   lang["REPAIR_HOURS"]
          },
          {
              "alignment": 'center',
              "dataField": 'repairCost',
              "caption":   lang["REPAIR_COST"]
          },
          {
              "alignment": 'center',
              "dataField": 'repairCode',
              "caption":   lang["REPAIR_CODE"]
          },
          {
              "alignment": 'center',
              "dataField": 'loginid',
              "caption":   lang["LOGIN_ID"]
          },
          {
              "alignment": 'center',
              "dataField": 'repairedBy',
              "caption":   lang["REPAIRED_BY"]
          },
          {
              "alignment": 'center',
              "dataField": 'ncsn',
              "caption":   lang["NC_SEQUENCE_NUMBER"]
          },
          {
              "alignment": 'center',
              "dataField": 'categoryCode',
              "caption":   lang["CATEGORY_CODE"]
          },
          {
              "alignment": 'center',
              "dataField": 'purchaseOrder',
              "caption":   lang["PURCHASE_ORDER"]
          },
          {
              "alignment": 'center',
              "dataField": 'replaceByToolNum',
              "caption":   lang["REPLACED_BY_ASSET_NUMBER"]
          },
          {
              "alignment": 'center',
              "dataField": 'gtype',
              "caption":   lang["TOOL_TYPE"]
          },
          {
              "alignment": 'center',
              "dataField": 'ncRequired',
              "caption":   lang["NONCONFORMANCE_REQ"]
          },
          {
              "alignment": 'center',
              "dataField": 'replaceAction',
              "caption":   lang["REPLACEMENT_ACTION"]
          },
          {
              "alignment": 'center',
              "dataField": 'dateRevised',
              "caption":   lang["DATE_REVISED"]
          },
          {
              "alignment": 'center',
              "dataField": 'revisedBy',
              "caption":   lang["REVISED_BY"]
          },
          {
              "alignment": 'center',
              "dataField": 'repairEndDate',
              "caption":   lang["DATE_REPAIR_COMPLETED"]
          },
          {
              "alignment": 'center',
              "dataField": 'businessUnit',
              "caption":   lang["BUSINESS_UNIT"]
          },

      ];
      return columns;
  }

}
