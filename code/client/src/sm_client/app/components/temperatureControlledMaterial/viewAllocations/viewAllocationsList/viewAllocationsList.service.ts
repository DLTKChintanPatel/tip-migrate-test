// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { QueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/queryRequestDTO.model';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';
import { map } from "rxjs/operators";
import { MaterialExpirSupOverrideRequestDTO } from 'src/sm_client/app/common/dataservice/dto/materialExpirSupOverrideRequestDTO.model';
import { TCMViewAllocationMassUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tCMViewAllocationMassUpdateRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class ViewAllocationsListService {
    constructor(private angularDataService: AngularDataService) {
    }

    getListGridColumns(lang: Map<string, string>) : Array<TipGridColumn> {
      let columns: Array<TipGridColumn> = [
          {
              "alignment": 'center',
              "dataField": 'lotCode',
              "caption":   lang["LOT_CODE"]
          },
          {
              "alignment": 'center',
              "dataField": 'container',
              "caption":   lang["CONTAINER"]
          },
          {
              "alignment": 'center',
              "dataField": 'inventoryStatus',
              "caption":   lang["INVENTORY_STATUS"]
          },
          {
              "alignment": 'center',
              "dataField": 'toolNum',
              "caption":   lang["STORAGE_LOCATION"]
          },
          {
              "alignment": 'center',
              "dataField": 'poNumber',
              "caption":   lang["PO_NUMBER"]
          },
          {
              "alignment": 'center',
              "dataField": 'poReleaseNum',
              "caption":   lang["PO_RELEASE_NUMBER"]
          },
          {
              "alignment": 'center',
              "dataField": 'poLine',
              "caption":   lang["PO_LINE_NUMBER"]
          },
          {
              "alignment": 'center',
              "dataField": 'supplier',
              "caption":   lang["SUPPLIER"]
          },
          {
              "alignment": 'center',
              "dataField": 'vname',
              "caption":   lang["SUPPLIER_NAME"]
          },
          {
              "alignment": 'center',
              "dataField": 'siteCode',
              "caption":   lang["SITE_CODE"]
          },
          {
              "alignment": 'center',
              "dataField": 'dateOfInventory',
              "dataType":  'datetime',
              "caption":   lang["DATE_OF_INVENTORY"]
          },
          {
              "alignment": 'center',
              "dataField": 'receivedBy',
              "caption":   lang["RECEIVED_BY"]
          },
          {
              "alignment": 'center',
              "dataField": 'partNumber',
              "caption":   lang["PART_NUMBER"]
          },
          {
              "alignment": 'center',
              "dataField": 'partDesc',
              "caption":   lang["DESCRIPTION"]
          },
          {
              "alignment": 'center',
              "dataField": 'partPlanner',
              "caption":   lang["PLANNER"]
          },
          {
              "alignment": 'center',
              "dataField": 'partBuyer',
              "caption":   lang["BUYER"]
          },
          {
              "alignment": 'center',
              "dataField": 'mslLevel',
              "caption":   lang["MOISTURE_SENSITIVITY_LEVEL"]
          },
          {
              "alignment": 'center',
              "dataField": 'cureType',
              "caption":   lang["CURE_TYPE"]
          },
          {
              "alignment": 'center',
              "dataField": 'msdsNumber',
              "caption":   lang["MSDS_NUMBER"]
          },
          {
              "alignment": 'center',
              "dataField": 'shelfLife',
              "caption":   lang["SHELF_LIFE_DAYS"]
          },
          {
              "alignment": 'center',
              "dataField": 'roomLifeMinutes',
              "caption":   lang["ROOM_LIFE_MINUTES"]
          },
          {
              "alignment": 'center',
              "dataField": 'shelfLifeExpirationDate',
              "dataType":  'date',
              "caption":   lang["SHELF_LIFE_EXPIRATION_DATE"]
          },
          {
              "alignment": 'center',
              "dataField": 'requalificationPerformed',
              "dataType":  'number',
              "caption":   lang["REQUALIFICATIONS_PERFORMED"]
          },
          {
              "alignment": 'center',
              "dataField": 'requalificationsAllowed',
              "dataType":  'boolean',
              "caption":   lang["REQUALIFICATIONS_ALLOWED"]
          },
          {
              "alignment": 'center',
              "dataField": 'remainingRoomMinutes',
              "caption":   lang["REMAINING_ROOM_MINUTES"]
          },
          {
              "alignment": 'center',
              "dataField": 'receiverNumber',
              "caption":   lang["RECEIVER_NUMBER"]
          },
          {
              "alignment": 'center',
              "dataField": 'dateReceiverCompleted',
              "dataType":  'date',
              "caption":   lang["DATE_RECEIVER_COMPLETED"]
          },
          {
              "alignment": 'center',
              "dataField": 'inspectedBy',
              "caption":   lang["INSPECTED_BY"]
          },
          {
              "alignment": 'center',
              "dataField": 'receiverDisposition',
              "caption":   lang["RECEIVER_DISPOSITION"]
          },
          {
              "alignment": 'center',
              "dataField": 'certificateNumber',
              "caption":   lang["CERTIFICATE_NUMBER"]
          },
          {
              "alignment": 'center',
              "dataField": 'preReleaseNumber',
              "caption":   lang["PRE_RELEASE_NUMBER"]
          },
          {
              "alignment": 'center',
              "dataField": 'workOrder',
              "caption":   lang["WORK_ORDER"]
          },
          {
              "alignment": 'center',
              "dataField": 'operationCode',
              "caption":   lang["OPERATION_CODE"]
          },
          {
              "alignment": 'center',
              "dataField": 'stepOrder',
              "caption":   lang["STEP_ORDER"]
          },
          {
              "alignment": 'center',
              "dataField": 'stepOrderSub',
              "caption":   lang["SUB_STEP_ORDER"]
          },
          {
              "alignment": 'center',
              "dataField": 'cureLoginId',
              "caption":   lang["CURE_LOGIN_ID"]
          },
          {
              "alignment": 'center',
              "dataField": 'dateCured',
              "caption":   lang["DATE_CURED"],
              "dataType":  'datetime'
          },
          {
              "alignment": 'center',
              "dataField": 'ovenAutoclave',
              "caption":   lang["OVEN_AUTOCLAVE"]
          },
          {
              "alignment": 'center',
              "dataField": 'shelfLifeWipExpirationDate',
              "dataType":  'datetime',
              "caption":   lang["SHELF_LIFE_WIP_EXPIRATION_DATE"]
          },
          {
              "alignment":          'center',
              "dataField":          'suppressMatAllocToHost',
              "caption":            lang["SUPPRESS_MATERIAL_ALLOCATION_TO_HOST"],
              "dataType":           'boolean',
              "calculateCellValue": function ( data ) {
                  let cellvalue = ( data.suppressMatAllocToHost == 'T' || data.suppressMatAllocToHost == true ) ? true : false;
                  return cellvalue;
              },
          },
          {
              "alignment": 'center',
              "dataField": 'roomTemperatureExpirationDate',
              "dataType":  'datetime',
              "caption":   lang["ROOM_TEMP_EXPIRATION"]
          },
          {
              "alignment": 'center',
              "dataField": 'coolerExpirationDate',
              "dataType":  'date',
              "caption":   lang["COOLER_EXPIRATION_DATE"]
          },
          {
              "alignment": 'center',
              "dataField": 'remainingCoolerMinutes',
              "caption":   lang["REMAINING_COOLER_MINUTES"]
          },
          {
              "alignment": 'center',
              "dataField": 'matHandlingExpLifeDate',
              "dataType":  'datetime',
              "format":    "MM/dd/yyyy hh:mm:ss a",
              "caption":   lang["MATERIAL_HANDLING_LIFE_EXPIRATION_DATE"]
          },
          {
              "alignment": 'center',
              "dataField": 'remHandlingLifeMinCure',
              "caption":   lang["REMAINING_HANDLING_LIFE_MINUTES_AT_CURE"]
          },
          {
              "alignment": 'center',
              "dataField": 'dateRevised',
              "dataType":  'datetime',
              "caption":   lang["DATE_OF_TRANSACTION"]
          },
          {
              "alignment": 'center',
              "dataField": 'transactionSn',
              "dataType":  'number',
              "caption":   lang["TRANSACTION_SN"]
          },
          {
              "alignment": 'center',
              "dataField": 'remRoomMinAtCure',
              "caption":   lang["REMAINING_ROOM_MINUTES_AT_CURE"]
          },
          {
              "alignment": 'center',
              "dataField": 'parentInventoryItemNumber',
              "caption":   lang["PARENT_INVENTORY_ITEM_NUMBER"]
          },
          {
              "alignment": 'center',
              "dataField": 'issuedQuantity',
              "dataType":  'number',
              "caption":   lang["ISSUED_QUANTITY"]
          },
          {
              "alignment": 'center',
              "dataField": 'location',
              "caption":   lang["LOCATION"]
          },
          {
              "alignment": 'center',
              "dataField": 'initialContainerQty',
              "dataType":  'number',
              "caption":   lang["INITIAL_CONTAINER_QTY"]
          },
      ];
      return columns;
  }

  getMaterialExpirViewOverrideGridColumns(lang: Map<string, string>) : Array<TipGridColumn> {
    let columns: Array<TipGridColumn> = [
        {
            "alignment": 'center',
            "dataField": 'whoApproved',
            "caption":   lang["WHO_APPROVED"]
        },
        {
            "alignment": 'center',
            "dataField": 'dateApproved',
            "dataType":  'datetime',
            "caption":   lang["DATE"]
        },
        {
            "alignment": 'center',
            "dataField": 'comments',
            "caption":   lang["COMMENTS"]
        },
    ];
    return columns;
}

getViewAllocationsrMassUpdateListColumns(lang: Map<string, string>) : Array<TipGridColumn> {
    let columns : Array<TipGridColumn>  =  [
        {
            "alignment": 'center',
            "dataField": 'workOrder',
            "caption":   lang["WORK_ORDER"]
        },
        {
            "alignment": 'center',
            "dataField": 'shelfLifeExpirationDate',
            "dataType":  'date',
            "caption":   lang["SHELF_LIFE_EXPIRATION_DATE"]
        },
        {
            "alignment": 'center',
            "dataField": 'shelfLifeWipExpirationDate',
            "dataType":  'datetime',
            "caption":   lang["SHELF_LIFE_WIP_EXPIRATION_DATE"]
        },
        {
            "alignment": 'center',
            "dataField": 'roomTemperatureExpirationDate',
            "dataType":  'datetime',
            "caption":   lang["ROOM_TEMP_EXPIRATION"]
        },
        {
            "alignment": 'center',
            "dataField": 'remainingRoomMinutes',
            "caption":   lang["REMAINING_ROOM_MINUTES"]
        },
        {
            "alignment": 'center',
            "dataField": 'inventoryItemNumber',
            "caption":   lang["INVENTORY_ITEM_NUMBER"]
        },
        {
            "alignment": 'center',
            "dataField": 'remainingCoolerMinutes',
            "caption":   lang["REMAINING_COOLER_MINUTES"]
        },
        {
            "alignment": 'center',
            "dataField": 'partNumber',
            "caption":   lang["PART_NUMBER"]
        },
        {
            "alignment": 'center',
            "dataField": 'partDesc',
            "caption":   lang["PART_DESCRIPTION"]
        },
        {
            "alignment": 'center',
            "dataField": 'coolerExpirationDate',
            "dataType":  'datetime',
            "caption":   lang["COOLER_EXPIRATION_DATE"]
        },
        {
            "alignment": 'center',
            "dataField": 'matHandlingExpLifeDate',
            "dataType":  'datetime',
            "caption":   lang["MATERIAL_HANDLING_LIFE_EXPIRATION_DATE"]
        },

    ];
    return columns;
}

  queryViewAllocations(params: QueryRequestDTO) {
    return this.angularDataService.queryViewAllocations(params).pipe(
      map(response => response.body)
    );
  }

  getMaterialExpirViewOverrideList(params: MaterialExpirSupOverrideRequestDTO) {
    return this.angularDataService.getMaterialExpirViewOverrideList(params).pipe(
      map(response => response.body)
    );
  }

  massUpdateViewAllocationList(params: TCMViewAllocationMassUpdateRequestDTO) {
    return this.angularDataService.massUpdateViewAllocationList(params).pipe(
      map(response => response.body)
    );
  }

  getMemo(params: MemoRequestDTO) {
    return this.angularDataService.getMemo(params).pipe(
        map(res => res.body)
    );
}

}

