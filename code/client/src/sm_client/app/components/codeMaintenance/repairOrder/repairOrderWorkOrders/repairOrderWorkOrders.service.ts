'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { WorkOrderRepairNumListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/workOrderRepairNumListRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class RepairOrderWorkOrdersService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getWorkOrderRepairNumList(params: WorkOrderRepairNumListRequestDTO) {
    return this.angularDataService.getWorkOrderRepairNumList(params)
      .pipe(map(response => response.body));
  }

  getRepairOrderWorkOrdersGridColumns(lang) {
      let columns:TipGridColumn[] = [
        {
          "alignment": 'center',
          "dataField": 'workOrder',
          "caption":   lang['WORK_ORDER']
        },
        {
            "alignment": 'center',
            "dataField": 'subjobNum',
            "caption":   lang['SUBJOB_NUMBER']
        },
        {
            "alignment": 'center',
            "dataField": 'partNumber',
            "caption":   lang['PART_NUMBER']
        },
        {
            "alignment": 'center',
            "dataField": 'partRevision',
            "caption":   lang['PART_REVISION']
        },
        {
            "alignment": 'center',
            "dataField": 'snPattern',
            "caption":   lang['SN_PATTERN_FORMAT']
        },
        {
            "alignment": 'center',
            "dataField": 'adddate',
            "caption":   lang['DATE_ADDED_TO_SYSTEM']
        },
        {
            "alignment": 'center',
            "dataField": 'jobdate',
            "caption":   lang['DATE_RELEASED']
        },
        {
            "alignment": 'center',
            "dataField": 'project',
            "caption":   lang['PROJECT']
        },
        {
            "alignment": 'center',
            "dataField": 'orderQty',
            "caption":   lang['ORDER_QUANTITY']
        },
        {
            "alignment": 'center',
            "dataField": 'planner',
            "caption":   lang['PLANNER']
        },
        {
            "alignment": 'center',
            "dataField": 'schCompleteDate',
            "caption":   lang['DATE_COMPLETE_SCHED']
        },
        {
            "alignment": 'center',
            "dataField": 'customerId',
            "caption":   lang['CUSTOMER_CODE']
        },
        {
            "alignment": 'center',
            "dataField": 'priority',
            "caption":   lang['WORKORDER_PRIORITY']
        },
        {
            "alignment": 'center',
            "dataField": 'woOffset',
            "caption":   lang['WORKORDER_OFFSET']
        },
        {
            "alignment": 'center',
            "dataField": 'configEffDate',
            "caption":   lang['CONFIGURATION_EFFECTIVE_DATE']
        },
        {
            "alignment": 'center',
            "dataField": 'bomConfigId',
            "caption":   lang['BOM_CONFIGURATION_ID']
        },
        {
            "alignment": 'center',
            "dataField": 'partStdCost',
            "caption":   lang['PART_STANDARD_COST']
        },
        {
            "alignment": 'center',
            "dataField": 'actualCost',
            "caption":   lang['ACTUAL_COST']
        },
        {
            "alignment": 'center',
            "dataField": 'totalIncurredCost',
            "caption":   lang['TOTAL_INCUR_COST']
        },
        {
            "alignment": 'center',
            "dataField": 'workOrderType',
            "caption":   lang['WORK_ORDER_TYPE']
        },
        {
            "alignment": 'center',
            "dataField": 'acctClassCode',
            "caption":   lang['ACCT_CLASS_CODE']
        },
        {
            "alignment": 'center',
            "dataField": 'productGroup',
            "caption":   lang['PRODUCT_GROUP']
        },
        {
            "alignment": 'center',
            "dataField": 'productSubgroup',
            "caption":   lang['PROD_SUB_GROUP']
        },
        {
            "alignment": 'center',
            "dataField": 'fracasIdentifier',
            "caption":   lang['FRACAS_IDENTIFIER']
        },
        {
            "alignment": 'center',
            "dataField": 'workSupervisor',
            "caption":   lang['WORK_SUPERVISOR']
        },
        {
            "alignment": 'center',
            "dataField": 'templateRouteCodeUsed',  // TFS-2506384: Fixed typo from templateRouterCodeUsed to templateRouteCodeUsed
            "caption":   lang['TEMPLATE_ROUTE_CODE_USED']  // TFS-2506375: Updated caption key to match standard across modules
        },
        {
            "alignment": 'center',
            "dataField": 'templateRouteRevUsed',
            "caption":   lang['ROUTE_TEMPLATE_REV']
        },
        {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang['BUSINESS_UNIT']
        },
        {
            "alignment": 'center',
            "dataField": 'workOrderTemplateUsed',  // TFS-2506375: Renamed from woRoutingTemplate
            "caption":   lang['WO_TEMPLATE_USED']
        },
        // TFS-2506375: Removed WO_TEMPLATE_REV column from repair order work orders grid per requirements. Field still exists in backend data but should not be displayed to users.
        // {
        //     "alignment": 'center',
        //     "dataField": 'woRoutingTemplateRev',
        //     "caption":   lang['WO_TEMPLATE_REV']
        // },
        {
            "alignment": 'center',
            "dataField": 'routeRev',
            "caption":   lang['ROUTE_HEADER_REV']
        },
        {
            "alignment": 'center',
            "dataField": 'whoModifiedRouting',
            "caption":   lang['ROUTE_REV_BY']
        },
        {
            "alignment": 'center',
            "dataField": 'dateModifiedRouting',
            "caption":   lang['ROUTE_REV_DATE']
        },
        {
            "alignment": 'center',
            "dataField": 'routingFromHost',
            "caption":   lang['ROUTING_FROM_HOST']
        },
        {
            "alignment": 'center',
            "dataField": 'routingRevision',
            "caption":   lang['ROUTING_REVISION']
        },
      ];
      return columns;
  }

}
