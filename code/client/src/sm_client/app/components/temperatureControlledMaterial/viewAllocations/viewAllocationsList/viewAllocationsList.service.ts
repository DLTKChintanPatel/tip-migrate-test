// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { QueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/queryRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { map } from "rxjs/operators";
import { MaterialExpirSupOverrideRequestDTO } from 'src/sm_client/app/common/dataservice/dto/materialExpirSupOverrideRequestDTO.model';
import { TCMViewAllocationMassUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tCMViewAllocationMassUpdateRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { Observable } from 'rxjs';
import { ViewAllocationQueryResponseDTO } from 'src/sm_client/app/common/dataservice/dto/viewAllocationQueryResponseDTO.model';
import { ModuleSetupRequestDTO } from 'src/sm_client/app/common/dataservice/dto/moduleSetupRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class ViewAllocationsListService {
    constructor(private angularDataService: AngularDataService) {
    }

    getListGridColumns(lang: Map<string, string>) : Array<TipGridColumn> {
      let columns: Array<TipGridColumn> = [
          {
				"id":	'viewAllocationsListGrid1',
              "alignment": 'center',
              "dataField": 'lotCode',
              "caption":   lang["LOT_CODE"]
          },
          {
				"id":	'viewAllocationsListGrid2',
              "alignment": 'center',
              "dataField": 'container',
              "caption":   lang["CONTAINER"]
          },
          {
				"id":	'viewAllocationsListGrid3',
              "alignment": 'center',
              "dataField": 'inventoryStatus',
              "caption":   lang["INVENTORY_STATUS"]
          },
          {
				"id":	'viewAllocationsListGrid4',
              "alignment": 'center',
              "dataField": 'toolNum',
              "caption":   lang["STORAGE_LOCATION"]
          },
          {
				"id":	'viewAllocationsListGrid5',
              "alignment": 'center',
              "dataField": 'poNumber',
              "caption":   lang["PO_NUMBER"]
          },
          {
				"id":	'viewAllocationsListGrid6',
              "alignment": 'center',
              "dataField": 'poReleaseNum',
              "caption":   lang["PO_RELEASE_NUMBER"]
          },
          {
				"id":	'viewAllocationsListGrid7',
              "alignment": 'center',
              "dataField": 'poLine',
              "caption":   lang["PO_LINE_NUMBER"]
          },
          {
				"id":	'viewAllocationsListGrid8',
              "alignment": 'center',
              "dataField": 'supplier',
              "caption":   lang["SUPPLIER"]
          },
          {
				"id":	'viewAllocationsListGrid9',
              "alignment": 'center',
              "dataField": 'vname',
              "caption":   lang["SUPPLIER_NAME"]
          },
          {
				"id":	'viewAllocationsListGrid10',
              "alignment": 'center',
              "dataField": 'siteCode',
              "caption":   lang["SITE_CODE"]
          },
          {
				"id":	'viewAllocationsListGrid11',
              "alignment": 'center',
              "dataField": 'dateOfInventory',
              "dataType":  'datetime',
              "caption":   lang["DATE_OF_INVENTORY"]
          },
          {
				"id":	'viewAllocationsListGrid12',
              "alignment": 'center',
              "dataField": 'receivedBy',
              "caption":   lang["RECEIVED_BY"]
          },
          {
				"id":	'viewAllocationsListGrid13',
              "alignment": 'center',
              "dataField": 'partNumber',
              "caption":   lang["PART_NUMBER"]
          },
          {
				"id":	'viewAllocationsListGrid14',
              "alignment": 'center',
              "dataField": 'partDesc',
              "caption":   lang["DESCRIPTION"]
          },
          {
				"id":	'viewAllocationsListGrid15',
              "alignment": 'center',
              "dataField": 'partPlanner',
              "caption":   lang["PLANNER"]
          },
          {
				"id":	'viewAllocationsListGrid16',
              "alignment": 'center',
              "dataField": 'partBuyer',
              "caption":   lang["BUYER"]
          },
          {
				"id":	'viewAllocationsListGrid17',
              "alignment": 'center',
              "dataField": 'mslLevel',
              "caption":   lang["MOISTURE_SENSITIVITY_LEVEL"]
          },
          {
				"id":	'viewAllocationsListGrid18',
              "alignment": 'center',
              "dataField": 'cureType',
              "caption":   lang["CURE_TYPE"]
          },
          {
				"id":	'viewAllocationsListGrid19',
              "alignment": 'center',
              "dataField": 'msdsNumber',
              "caption":   lang["MSDS_NUMBER"]
          },
          {
				"id":	'viewAllocationsListGrid20',
              "alignment": 'center',
              "dataField": 'shelfLife',
              "caption":   lang["SHELF_LIFE_DAYS"]
          },
          {
				"id":	'viewAllocationsListGrid21',
              "alignment": 'center',
              "dataField": 'roomLifeMinutes',
              "caption":   lang["MECHANICAL_LIFE_MINUTES"]
          },
          {
				"id":	'viewAllocationsListGrid22',
              "alignment": 'center',
              "dataField": 'shelfLifeExpirationDate',
              "dataType":  'date',
              "caption":   lang["SHELF_LIFE_EXPIRATION_DATE"]
          },
          {
				"id":	'viewAllocationsListGrid23',
              "alignment": 'center',
              "dataField": 'requalificationPerformed',
              "dataType":  'number',
              "caption":   lang["REQUALIFICATIONS_PERFORMED"]
          },
          {
				"id":	'viewAllocationsListGrid24',
              "alignment": 'center',
              "dataField": 'requalificationsAllowed',
              "dataType":  'boolean',
              "caption":   lang["REQUALIFICATIONS_ALLOWED"]
          },
          {
				"id":	'viewAllocationsListGrid25',
              "alignment": 'center',
              "dataField": 'remainingRoomMinutes',
              "caption":   lang["REMAINING_MECHANICAL_LIFE_MINUTES"]
          },
          {
				"id":	'viewAllocationsListGrid26',
              "alignment": 'center',
              "dataField": 'receiverNumber',
              "caption":   lang["RECEIVER_NUMBER"]
          },
          {
				"id":	'viewAllocationsListGrid27',
              "alignment": 'center',
              "dataField": 'dateReceiverCompleted',
              "dataType":  'date',
              "caption":   lang["DATE_RECEIVER_COMPLETED"]
          },
          {
				"id":	'viewAllocationsListGrid28',
              "alignment": 'center',
              "dataField": 'inspectedBy',
              "caption":   lang["INSPECTED_BY"]
          },
          {
				"id":	'viewAllocationsListGrid29',
              "alignment": 'center',
              "dataField": 'receiverDisposition',
              "caption":   lang["RECEIVER_DISPOSITION"]
          },
          {
				"id":	'viewAllocationsListGrid30',
              "alignment": 'center',
              "dataField": 'certificateNumber',
              "caption":   lang["CERTIFICATE_NUMBER"]
          },
          {
				"id":	'viewAllocationsListGrid31',
              "alignment": 'center',
              "dataField": 'preReleaseNumber',
              "caption":   lang["PRE_RELEASE_NUMBER"]
          },
          {
				"id":	'viewAllocationsListGrid32',
              "alignment": 'center',
              "dataField": 'workOrder',
              "caption":   lang["WORK_ORDER"]
          },
          {
				"id":	'viewAllocationsListGrid33',
              "alignment": 'center',
              "dataField": 'operationCode',
              "caption":   lang["OPERATION_CODE"]
          },
          {
				"id":	'viewAllocationsListGrid34',
              "alignment": 'center',
              "dataField": 'stepOrder',
              "caption":   lang["STEP_ORDER"]
          },
          {
				"id":	'viewAllocationsListGrid35',
              "alignment": 'center',
              "dataField": 'stepOrderSub',
              "caption":   lang["SUB_STEP_ORDER"]
          },
          {
				"id":	'viewAllocationsListGrid36',
              "alignment": 'center',
              "dataField": 'cureLoginId',
              "caption":   lang["CURE_LOGIN_ID"]
          },
          {
				"id":	'viewAllocationsListGrid37',
              "alignment": 'center',
              "dataField": 'dateCured',
              "caption":   lang["DATE_CURED"],
              "dataType":  'datetime'
          },
          {
				"id":	'viewAllocationsListGrid38',
              "alignment": 'center',
              "dataField": 'ovenAutoclave',
              "caption":   lang["OVEN_AUTOCLAVE"]
          },
          {
				"id":	'viewAllocationsListGrid39',
              "alignment": 'center',
              "dataField": 'shelfLifeWipExpirationDate',
              "dataType":  'datetime',
              "caption":   lang["SHELF_LIFE_WIP_EXPIRATION_DATE"]
          },
          {
				"id":	'viewAllocationsListGrid40',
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
              "caption":   lang["MECHANICAL_LIFE_EXPIRATION_DATE"]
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
              "caption":   lang["STAGING_LIFE_EXPIRATION_DATE"]
          },
          {
              "alignment": 'center',
              "dataField": 'remStagingLifeMinCure',
              "caption":   lang["REMAINING_STAGING_LIFE_MINUTES_AT_CURE"]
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
              "dataType": 'number',
              "caption":   lang["REMAINING_MECHANICAL_LIFE_MINUTES_AT_CURE"]
          },
          {
              "alignment": 'center',
              "dataField": 'parentInventoryItemNumber',
              "caption":   lang["PARENT_INVENTORY_ITEM_NUMBER"]
          },
          {
              "alignment": 'center',
              "dataField": 'snIssuedQuantity',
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
          {
            "alignment": 'center',
            "dataField": 'invAbbrev',
            "caption":   lang["INV_ABBREV"]
          },
          {
            "alignment": 'center',
            "dataField": 'warehouse',
            "caption":   lang["WAREHOUSE"]
          },
          {
            "alignment": 'center',
            "dataField": 'customerCode',
            "caption":   lang["CUSTOMER_CODE"]
          },
          {
            "alignment": 'center',
            "dataField": 'transactionType',
            "caption":   lang["TRANSACTION_TYPE"]
          },
          {
            "alignment": 'center',
            "dataField": 'reasonCode',
            "caption":   lang["REASON_CODE"]
          },
  {
            "alignment": 'center',
            "dataField": 'remainingHandlingLifeMinutes', 
            "dataType":  'number',
            "caption":   lang["REMAINING_HANDLING_LIFE_MINUTES"]
          },
          {
            "alignment": 'center',
            "dataField": 'handlingLifeExpirationDate', 
            "dataType":  'datetime',
            "caption":   lang["HANDLING_LIFE_EXPIRATION_DATE"]
          },
          {
            "alignment": 'center',
            "dataField": 'handlingLifeMinutes', 
            "dataType":  'number',
            "caption":   lang["HANDLING_LIFE_MINUTES"]
          },
          {
            "alignment": 'center',
            "dataField": 'remHandlingLifeMinCure', 
            "dataType":  'number',
            "caption":   lang["REMAINING_HANDLING_LIFE_MINUTES_AT_CURE"]
          },
          {
            "alignment": 'center',
            "dataField": 'locationCode',
            "caption":   lang["LOCATION_CODE"]
          },
      ];
      return columns;
  }

  getMaterialExpirViewOverrideGridColumns(lang: Map<string, string>) : Array<TipGridColumn> {
    let columns: Array<TipGridColumn> = [
        {
				"id":	'viewAllocationsListGrid41',
            "alignment": 'center',
            "dataField": 'whoApproved',
            "caption":   lang["WHO_APPROVED"]
        },
        {
				"id":	'viewAllocationsListGrid42',
            "alignment": 'center',
            "dataField": 'dateApproved',
            "dataType":  'datetime',
            "caption":   lang["DATE"]
        },
        {
				"id":	'viewAllocationsListGrid43',
            "alignment":    'center',
            "dataField":    'comments',
            "caption":      lang["COMMENTS"],
            "cellTemplate": (container, options) => {
                $('<div>').html(options.data.comments).appendTo(container);
            }
        },
    ];
    return columns;
}

getViewAllocationsrMassUpdateListColumns(lang: Map<string, string>) : Array<TipGridColumn> {
    let columns : Array<TipGridColumn>  =  [
        {
				"id":	'viewAllocationsListGrid44',
            "alignment": 'center',
            "dataField": 'workOrder',
            "caption":   lang["WORK_ORDER"]
        },
        {
				"id":	'viewAllocationsListGrid45',
            "alignment": 'center',
            "dataField": 'shelfLifeExpirationDate',
            "dataType":  'date',
            "caption":   lang["SHELF_LIFE_EXPIRATION_DATE"]
        },
        {
				"id":	'viewAllocationsListGrid46',
            "alignment": 'center',
            "dataField": 'shelfLifeWipExpirationDate',
            "dataType":  'datetime',
            "caption":   lang["SHELF_LIFE_WIP_EXPIRATION_DATE"]
        },
        {
				"id":	'viewAllocationsListGrid47',
            "alignment": 'center',
            "dataField": 'roomTemperatureExpirationDate',
            "dataType":  'datetime',
            "caption":   lang["MECHANICAL_LIFE_EXPIRATION_DATE"]
        },
        {
				"id":	'viewAllocationsListGrid48',
            "alignment": 'center',
            "dataField": 'remainingRoomMinutes',
            "caption":   lang["REMAINING_MECHANICAL_LIFE_MINUTES"]
        },
        {
				"id":	'viewAllocationsListGrid49',
            "alignment": 'center',
            "dataField": 'inventoryItemNumber',
            "caption":   lang["INVENTORY_ITEM_NUMBER"]
        },
        {
				"id":	'viewAllocationsListGrid50',
            "alignment": 'center',
            "dataField": 'remainingCoolerMinutes',
            "caption":   lang["REMAINING_COOLER_MINUTES"]
        },
        {
				"id":	'viewAllocationsListGrid51',
            "alignment": 'center',
            "dataField": 'partNumber',
            "caption":   lang["PART_NUMBER"]
        },
        {
				"id":	'viewAllocationsListGrid52',
            "alignment": 'center',
            "dataField": 'partDesc',
            "caption":   lang["PART_DESCRIPTION"]
        },
        {
				"id":	'viewAllocationsListGrid53',
            "alignment": 'center',
            "dataField": 'coolerExpirationDate',
            "dataType":  'datetime',
            "caption":   lang["COOLER_EXPIRATION_DATE"]
        },
        {
				"id":	'viewAllocationsListGrid54',
            "alignment": 'center',
            "dataField": 'matHandlingExpLifeDate',
            "dataType":  'datetime',
            "caption":   lang["MATERIAL_HANDLING_LIFE_EXPIRATION_DATE"]
        },
        {
            "id":	'viewAllocationsListGrid55',
            "alignment": 'center',
            "dataField": 'handlingLifeExpirationDate',
            "dataType":  'datetime',
            "caption":   lang["HANDLING_LIFE_EXPIRATION_DATE"]
        },
        {
            "id":	'viewAllocationsListGrid56',
            "alignment": 'center',
            "dataField": 'remainingHandlingLifeMinutes',
            "caption":   lang["REMAINING_HANDLING_LIFE_MINUTES"]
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

  massUpdateViewAllocationList(params: TCMViewAllocationMassUpdateRequestDTO): Observable<ViewAllocationQueryResponseDTO> {
    return this.angularDataService.massUpdateViewAllocationList(params).pipe(
      map(response => response.body)
    );
  }

  getMemo(params: MemoRequestDTO) {
    return this.angularDataService.getMemo(params).pipe(
        map(res => res.body)
    );
}

  getModuleSetupData(params: ModuleSetupRequestDTO) {
    return this.angularDataService.getModuleSetupData(params).pipe(map(response => response.body));
  }

}

