// LINT_TAG 55E4FB13F6DF5415BBA4247F73243E321AD32FF67423B568CCA328ED6BA9D5CF
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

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
				"id":	'assetRepairListGrid1',
              "alignment": 'center',
              "dataField": 'toolNum',
              "caption":   lang["ASSET_NUMBER"]
          },
          {
				"id":	'assetRepairListGrid2',
              "alignment": 'center',
              "dataField": 'workOrder',
              "caption":   lang["WORK_ORDER"]

          },
          {
				"id":	'assetRepairListGrid3',
              "alignment": 'center',
              "dataField": 'repairStartDate',
              "caption":   lang["DATE_REPAIR_STARTED"],
              "dataType":  'date'
          },
          {
				"id":	'assetRepairListGrid4',
              "alignment": 'center',
              "dataField": 'repairHrs',
              "caption":   lang["REPAIR_HOURS"]
          },
          {
				"id":	'assetRepairListGrid5',
              "alignment": 'center',
              "dataField": 'repairCost',
              "caption":   lang["REPAIR_COST"]
          },
          {
				"id":	'assetRepairListGrid6',
              "alignment": 'center',
              "dataField": 'repairCode',
              "caption":   lang["REPAIR_CODE"]
          },
          {
				"id":	'assetRepairListGrid7',
              "alignment": 'center',
              "dataField": 'loginid',
              "caption":   lang["LOGIN_ID"]
          },
          {
				"id":	'assetRepairListGrid8',
              "alignment": 'center',
              "dataField": 'repairedBy',
              "caption":   lang["REPAIRED_BY"]
          },
          {
				"id":	'assetRepairListGrid9',
              "alignment": 'center',
              "dataField": 'ncsn',
              "caption":   lang["NC_SEQUENCE_NUMBER"]
          },
          {
				"id":	'assetRepairListGrid10',
              "alignment": 'center',
              "dataField": 'categoryCode',
              "caption":   lang["CATEGORY_CODE"]
          },
          {
				"id":	'assetRepairListGrid11',
              "alignment": 'center',
              "dataField": 'purchaseOrder',
              "caption":   lang["PURCHASE_ORDER"]
          },
          {
				"id":	'assetRepairListGrid12',
              "alignment": 'center',
              "dataField": 'replaceByToolNum',
              "caption":   lang["REPLACED_BY_ASSET_NUMBER"]
          },
          {
				"id":	'assetRepairListGrid13',
              "alignment": 'center',
              "dataField": 'gtype',
              "caption":   lang["TOOL_TYPE"]
          },
          {
				"id":	'assetRepairListGrid14',
              "alignment": 'center',
              "dataField": 'ncRequired',
              "caption":   lang["NONCONFORMANCE_REQ"]
          },
          {
				"id":	'assetRepairListGrid15',
              "alignment": 'center',
              "dataField": 'replaceAction',
              "caption":   lang["REPLACEMENT_ACTION"]
          },
          {
				"id":	'assetRepairListGrid16',
              "alignment": 'center',
              "dataField": 'dateRevised',
              "caption":   lang["DATE_REVISED"]
          },
          {
				"id":	'assetRepairListGrid17',
              "alignment": 'center',
              "dataField": 'revisedBy',
              "caption":   lang["REVISED_BY"]
          },
          {
				"id":	'assetRepairListGrid18',
              "alignment": 'center',
              "dataField": 'repairEndDate',
              "caption":   lang["DATE_REPAIR_COMPLETED"]
          },
          {
				"id":	'assetRepairListGrid19',
              "alignment": 'center',
              "dataField": 'businessUnit',
              "caption":   lang["BUSINESS_UNIT"]
          },

      ];
      return columns;
  }

}
