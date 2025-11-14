import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { CustomElementSaveRequestDto } from "src/sm_client/app/common/dataservice/dto/customElementSaveRequestDto.model";
import { ModuleSetupRequestDTO } from "src/sm_client/app/common/dataservice/dto/moduleSetupRequestDTO.model";
import { UpdateWorkOrderOperationStepsRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateWorkOrderOperationStepsRequestDTO.model";
import { TipGridColumn } from "../../tipBasicComponents/grid/grid.types";
import { ShopFloorExecutionDomain } from "../shopFloorExecution.domain";
import { SfeListComponent } from "./sfeList.component";

@Injectable({
    providedIn: 'root'
})
export class SfeListService {
    constructor(private angularDataService: AngularDataService,public domain: ShopFloorExecutionDomain) {

    }

    getModuleSetupData(params: ModuleSetupRequestDTO) {
        return this.angularDataService.getModuleSetupData(params).pipe(map(response => response.body));
    }

    getListGridColumnsTI(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang["WORK_ORDER"],
            },
            {
                "alignment": 'center',
                "dataField": 'priority',
                "caption":   lang["PRIORITY"],
            },
            {
                "alignment": 'center',
                "dataField": 'prioritySequence',
                "caption":   lang["PRIORITY_SEQ"],
            },
            {
                "alignment": 'center',
                "dataField": 'schCompleteDate',
                "caption":   lang["DATE_COMPLETE_SCHED"],
            },
            {
                "alignment": 'center',
                "dataField": 'serialnum',
                "caption":   lang["SERIAL_NUMBER"],
            },
            {
                "alignment": 'center',
                "dataField": 'operator',
                "caption":   lang["OPERATOR"],
            },
            {
                "alignment": 'center',
                "dataField": 'opdatetime',
                "caption":   lang["DATE_OPERATION"],
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang["PART_NUMBER"],
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "caption":   lang["PART_DESCRIPTION"],
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang["PART_REVISION"],
            },
            {
                "alignment": 'center',
                "dataField": 'lastOperation',
                "caption":   lang["LAST_OPERATION"],
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang["LAST_STEP_ORDER"],
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang["LAST_SUB_STEP_ORDER"],
            },
            {
                "alignment": 'center',
                "dataField": 'nextOperation',
                "caption":   lang["NEXT_OPERATION"],
            },
            {
                "alignment": 'center',
                "dataField": 'nextOperationStepOrder',
                "caption":   lang["NEXT_STEP_ORDER"],
            },
            {
                "alignment": 'center',
                "dataField": 'nextOperationStepOrderSub',
                "caption":   lang["NEXT_SUB_STEP_ORDER"],
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "caption":   lang["WORK_CENTER"],
            },
            {
                "alignment": 'center',
                "dataField": 'factoryCode',
                "caption":   lang["FACTORY_CODE"],
            },
            {
                "alignment": 'center',
                "dataField": 'locateCode',
                "caption":   lang["LOCATION_CODE"],
            },
            {
                "alignment": 'center',
                "dataField": 'passFail',
                "caption":   lang["PASS_OR_FAIL"],
            },
            {
                "alignment": 'center',
                "dataField": 'ncsn',
                "caption":   lang["NC_SEQUENCE"],
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang["REVISION"],
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang["REVISED_BY"],
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption":   lang["DATE_REVISED"],
            },
            {
                "alignment": 'center',
                "dataField": 'storedUid',
                "caption":   lang["STORED_UID"],
            },
            {
                "alignment": 'center',
                "dataField": 'concatenatedUid',
                "caption":   lang["CONCAT_UID"],
            },
            {
                "alignment": 'center',
                "dataField": 'itemType',
                "caption":   lang["ITEM_TYPE"],
            },
            {
                "alignment": 'center',
                "dataField": 'project',
                "caption":   lang["WO_PROJECT"],
            },
            {
                "alignment": 'center',
                "dataField": 'projectDesc',
                "caption":   lang["PROJECT_DESC"],
            },
            {
                "alignment": 'center',
                "dataField": 'orderQty',
                "caption":   lang["ORDER_QUANTITY"],
            },
            {
                "alignment": 'center',
                "dataField": 'templateRouterCodeUsed',
                "caption":   lang["WO_ROUTE_TEMPLATE"],
            },
            {
                "alignment": 'center',
                "dataField": 'templateRouteRevUsed',
                "caption":   lang["WO_ROUTE_TEMPLATE_REV"],
            },
            {
                "alignment": 'center',
                "dataField": 'planner',
                "caption":   lang["PLANNER"],
            },
            {
                "alignment": 'center',
                "dataField": 'jobdate',
                "caption":   lang["WO_DATE_RELEASED"],
            },
            {
                "alignment":          'center',
                "dataField":          'workOrderStatus',
                "caption":            lang["WORK_ORDER_STATUS"],
                //This function will be reformed to a util in migration time
                "calculateCellValue": function (data) {
                    switch (data.workOrderStatus) {
                        case "REL":
                            return lang["RELEASED"];
                        case "WIP":
                            return lang["STARTED"];
                        case "CMP":
                            return lang["COMPLETE"];
                        case "CLS":
                            return lang["CANCELLED"];
                        default:
                            return "";
                    }
                },
            },
            {
                "alignment": 'center',
                "dataField": 'lineQty',
                "caption":   lang["LINE_QUANTITY"],
            },
            {
                "alignment": 'center',
                "dataField": 'heatCode',
                "caption":   lang["HEAT_CODE"],
            },
            {
                "alignment": 'center',
                "dataField": 'dateCode',
                "caption":   lang["DATE_CODE"],
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   lang["LOT_CODE"],
            },
            {
                "alignment": 'center',
                "dataField": 'traceCode',
                "caption":   lang["TRACE_CODE"],
            },
            {
                "alignment": 'center',
                "dataField": 'planNumber',
                "caption":   lang["MFG_PLAN_NUMBER"],
            },
            {
                "alignment": 'center',
                "dataField": 'planRevision',
                "caption":   lang["MFG_PLAN_REVISION"],
            },
            {
                "alignment": 'center',
                "dataField": 'nextWorkCenter',
                "caption":   lang["NEXT_WORK_CENTER"],
            },
        ];

        return columns;
    }

    getListGridColumnsWO(lang: Map<string, string>) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang["WORK_ORDER"],
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang["PART_NUMBER"],
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "caption":   lang["PART_DESCRIPTION"],
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang["PART_REVISION"],
            },
            {
                "alignment":          'center',
                "dataField":          'workOrderStatus',
                "caption":            lang["WORK_ORDER_STATUS"],
                //This function will be reformed to a util in migration time
                "calculateCellValue": function (data) {
                    switch (data.workOrderStatus) {
                        case "REL":
                            return lang["RELEASED"];
                        case "WIP":
                            return lang["STARTED"];
                        case "CMP":
                            return lang["COMPLETE"];
                        case "CLS":
                            return lang["CANCELLED"];
                        default:
                            return "";
                    }
                },
            },
            {
                "alignment": 'center',
                "dataField": 'priority',
                "caption":   lang["SFE_PRIORITY"],
            },
            {
                "alignment": 'center',
                "dataField": 'snPattern',
                "caption":   lang["SN_PATTERN_FORMAT"],
            },
            {
                "alignment": 'center',
                "dataField": 'adddate',
                "caption":   lang["DATE_ADDED_TO_SYSTEM"],
            },
            {
                "alignment": 'center',
                "dataField": 'jobdate',
                "caption":   lang["DATE_RELEASED"],
            },
            {
                "alignment": 'center',
                "dataField": 'project',
                "caption":   lang["PROJECT"],
            },
            {
                "alignment": 'center',
                "dataField": 'projectDesc',
                "caption":   lang["PROJECT_DESC"],
            },
            {
                "alignment": 'center',
                "dataField": 'contract',
                "caption":   lang["CONTRACT"],
            },
            {
                "alignment": 'center',
                "dataField": 'orderQty',
                "caption":   lang["ORDER_QUANTITY"],
            },
            {
                "alignment": 'center',
                "dataField": 'schCompleteDate',
                "caption":   lang["DATE_COMPLETE_SCHED"],
            },
            {
                "alignment": 'center',
                "dataField": 'planner',
                "caption":   lang["PLANNER"],
            },
            {
                "alignment": 'center',
                "dataField": 'subjobNum',
                "caption":   lang["SUBJOB_NUMBER"],
            },
            {
                "alignment": 'center',
                "dataField": 'customerId',
                "caption":   lang["CUSTOMER"],
            },
            {
                "alignment": 'center',
                "dataField": 'woOffset',
                "caption":   lang["WORKORDER_OFFSET"],
            },
            {
                "alignment": 'center',
                "dataField": 'partStdCost',
                "caption":   lang["PART_STANDARD_COST"],
            },
            {
                "alignment": 'center',
                "dataField": 'actualCost',
                "caption":   lang["ACTUAL_COST"],
            },
            {
                "alignment": 'center',
                "dataField": 'totalIncurredCost',
                "caption":   lang["TOTAL_INCUR_COST"],
            },
            {
                "alignment": 'center',
                "dataField": 'workOrderType',
                "caption":   lang["WORK_ORDER_TYPE"],
            },
            {
                "alignment": 'center',
                "dataField": 'acctClassCode',
                "caption":   lang["ACCT_CLASS_CODE"],
            },
            {
                "alignment": 'center',
                "dataField": 'configEffDate',
                "caption":   lang["CONF_EFFECTIVE_DATE"],
            },
            {
                "alignment": 'center',
                "dataField": 'bomConfigId',
                "caption":   lang["BOM_CONF_ID"],
            },
            {
                "alignment": 'center',
                "dataField": 'productGroup',
                "caption":   lang["PRODUCT_GROUP"],
            },
            {
                "alignment": 'center',
                "dataField": 'productSubgroup',
                "caption":   lang["PROD_SUB_GROUP"],
            },
            {
                "alignment": 'center',
                "dataField": 'fracasIdentifier',
                "caption":   lang["FRACAS_IDENTIFIER"],
            },
            {
                "alignment": 'center',
                "dataField": 'workSupervisor',
                "caption":   lang["WORK_SUPERVISOR"],
            },
            {
                "alignment": 'center',
                "dataField": 'templateRouterCodeUsed',
                "caption":   lang["ROUTE_TEMPLATE"],
            },
            {
                "alignment": 'center',
                "dataField": 'templateRouteRevUsed',
                "caption":   lang["ROUTE_TEMPLATE_REV"],
            },
            {
                "alignment": 'center',
                "dataField": 'templateRouteNumberUsed',
                "caption":   lang["ROUTE_TEMPLATE_NUM"],
            },
            {
                "alignment": 'center',
                "dataField": 'woRoutingTemplate',
                "caption":   lang["WO_TEMPLATE"],
            },
            {
                "alignment": 'center',
                "dataField": 'woRoutingTemplateRev',
                "caption":   lang["WO_TEMPLATE_REV"],
            },
            {
                "alignment": 'center',
                "dataField": 'routeRev',
                "caption":   lang["ROUTE_HEADER_REV"],
            },
            {
                "alignment": 'center',
                "dataField": 'whoModifiedRouting',
                "caption":   lang["ROUTE_REV_BY"],
            },
            {
                "alignment": 'center',
                "dataField": 'dateModifiedRouting',
                "caption":   lang["ROUTE_REV_DATE"],
            },
            {
                "alignment": 'center',
                "dataField": 'routingFromHost',
                "caption":   lang["ROUTE_FROM_HOST"],
            },
            {
                "alignment": 'center',
                "dataField": 'mrpRouteRev',
                "caption":   lang["MRP_REVISION"],
            },
            {
                "alignment": 'center',
                "dataField": 'repairNumber',
                "caption":   lang["REPAIR_NUMBER"],
            },
            {
                "alignment": 'center',
                "dataField": 'hostOrganization',
                "caption":   lang["ORGANIZATION"],
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"],
            },
            {
                "alignment": 'center',
                "dataField": 'routeType',
                "caption":   lang["ROUTING_TYPE"],
            },
            {
                "alignment": 'center',
                "dataField": 'routeReleased',
                "caption":   lang["ROUTE_RELEASED"],
            },
            {
                "alignment": 'center',
                "dataField": 'planNumber',
                "caption":   lang["MFG_PLAN_NUMBER"],
            },
            {
                "alignment": 'center',
                "dataField": 'planRevision',
                "caption":   lang["MFG_PLAN_REVISION"],
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   lang["LOT_CODE"],
            },

            {
                "alignment": 'center',
                "dataField": 'projectPriorityRating',
                "caption":   lang["PROJECT_PRIORITY_RATING"],
            },
            {
                "alignment": 'center',
                "dataField": 'prioritySequence',
                "caption":   lang["PRIORITY_SEQ"],
            },
            {
                "alignment": 'center',
                "dataField": 'hostWorkOrderPriority',
                "caption":   lang["HOST_WORK_ORDER_PRIORITY"],
            },
            {
                "alignment": 'center',
                "dataField": 'nextOperation',
                "caption":   lang["NEXT_OPERATION"],
            },
            {
                "alignment": 'center',
                "dataField": 'lastOperation',
                "caption":   lang["LAST_OPERATION"],
            },
            {
                "alignment": 'center',
                "dataField": 'lastStepOrder',
                "caption":   lang["LAST_STEP_ORDER"],
            },
            {
                "alignment": 'center',
                "dataField": 'lastSubStepOrder',
                "caption":   lang["LAST_SUB_STEP_ORDER"],
            },
            {
                "alignment": 'center',
                "dataField": 'nextStepOrder',
                "caption":   lang["NEXT_STEP_ORDER"],
            },
            {
                "alignment": 'center',
                "dataField": 'nextSubStepOrder',
                "caption":   lang["NEXT_SUB_STEP_ORDER"],
            },
            {
                "alignment":          'center',
                "dataField":          'openNcCount',
                "caption":            lang["OPEN_NC"],
                "dataType":           "boolean",
                "calculateCellValue": (rowData) => {
                    return (rowData.openNcCount && rowData.openNcCount > 0 ) ? true : false;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'nextWorkCenter',
                "caption":   lang["NEXT_WORK_CENTER"],
            },
            
        ];
        return columns;
    }

    getRoutingOperationFields(lang: Map<string, string>) {
        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'operationStatus',
                "caption":      lang["OPERATION_STATUS"],
               "setCellValue": function (rowData, value, currentRowData) {
                    var newValue = (value ? value : '');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang["STEP_ORDER"],
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderDesc',
                "caption":   lang["STEP_ORDER_DESC"],
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang["OPERATION_CODE"],
            },
            {
                "alignment": 'center',
                "dataField": 'operationDesc',
                "caption":   lang["OPERATION_DESC"],
            },
            {
                "alignment": 'center',
                "dataField": 'opcodeRevision',
                "caption":   lang["OPERATION_CODE_REVISION"],
            },
            {
                "alignment": 'center',
                "dataField": 'altOperation',
                "caption":   lang["OPERATION_METHOD"],
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang["SUB_STEP_ORDER"],
            },
            {
                "alignment": 'center',
                "dataField": 'qtyMfg',
                "caption":   lang["MFG_COMPLETION_QTY"],
            },
            {
                "alignment": 'center',
                "dataField": 'qtyAccepted',
                "caption":   lang["ACCEPTED_QTY"],
            },
            {
                "alignment": 'center',
                "dataField": 'qtyScrap',
                "caption":   lang["SCRAPPED_QTY"],
            },
            {
                "alignment": 'center',
                "dataField": 'qtyNcr',
                "caption":   lang["NCR_QTY"],
            },

            {
                "alignment":          'center',
                "dataField":          'opControlInspection',
                "caption":            lang["INSPECTION"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlInspection == 'T' || data.opControlInspection == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'opControlManufacturing',
                "caption":            lang["MANUFACTURING"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlManufacturing == 'T' || data.opControlManufacturing == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'opControlOsp',
                "caption":            lang["OSP"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlOsp == 'T' || data.opControlOsp == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'reworkStep',
                "caption":            lang["REWORK_STEP"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.reworkStep == 'T' || data.reworkStep == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment": 'center',
                "dataField": 'reworkType',
                "caption":   lang["REWORK_TYPE"],
            },
            {
                "alignment": 'center',
                "dataField": 'proccessCode',
                "caption":   lang["PROCESS_CODE"],
            },
            {
                "alignment": 'center',
                "dataField": 'deptCode',
                "caption":   lang["DEPARTMENT_CODE"],
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "caption":   lang["WORK_CENTER"],
            },
            {
                "alignment": 'center',
                "dataField": 'operationHours',
                "caption":   lang["OPERATION_HOURS"],
            },
            {
                "alignment": 'center',
                "dataField": 'altOperation',
                "caption":   lang["ALTERNATE_OPERATION"],
            },
            {
                "alignment": 'center',
                "dataField": 'whoModifiedStep',
                "caption":   lang["REVISED_BY"],
            },
            {
                "alignment": 'center',
                "dataType":  'datetime',
                "dataField": 'dateModifiedStep',
                "caption":   lang["DATE_REVISED"],
            },
            {
                "alignment":    'center',
                "dataField":    'operator',
                "caption":      lang["OPERATOR_ASSIGNED"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'stepQty',
                "caption":   lang['STEP_QUANTITY']
            },
        ];
        return columns;
    }

    getListGridColumnsWORoute(lang: Map<string, string>) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang["WORK_ORDER"],
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang["PART_NUMBER"],
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "caption":   lang["PART_DESCRIPTION"],
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang["PART_REVISION"],
            },
            {
                "alignment":          'center',
                "dataField":          'workOrderStatus',
                "caption":            lang["WORK_ORDER_STATUS"],
                //This function will be reformed to a util in migration time
                "calculateCellValue": function (data) {
                    switch (data.workOrderStatus) {
                        case "REL":
                            return lang["RELEASED"];
                        case "WIP":
                            return lang["STARTED"];
                        case "CMP":
                            return lang["COMPLETE"];
                        case "CLS":
                            return lang["CANCELLED"];
                        default:
                            return "";
                    }
                },
            },
            {
                "alignment": 'center',
                "dataField": 'priority',
                "caption":   lang["SFE_PRIORITY"],
            },
            {
                "alignment": 'center',
                "dataField": 'snPattern',
                "caption":   lang["SN_PATTERN_FORMAT"],
            },
            {
                "alignment": 'center',
                "dataField": 'adddate',
                "caption":   lang["DATE_ADDED_TO_SYSTEM"],
            },
            {
                "alignment": 'center',
                "dataField": 'jobdate',
                "caption":   lang["DATE_RELEASED"],
            },
            {
                "alignment": 'center',
                "dataField": 'project',
                "caption":   lang["PROJECT"],
            },
            {
                "alignment": 'center',
                "dataField": 'projectDesc',
                "caption":   lang["PROJECT_DESC"],
            },
            {
                "alignment": 'center',
                "dataField": 'contract',
                "caption":   lang["CONTRACT"],
            },
            {
                "alignment": 'center',
                "dataField": 'orderQty',
                "caption":   lang["ORDER_QUANTITY"],
            },
            {
                "alignment": 'center',
                "dataField": 'schCompleteDate',
                "caption":   lang["DATE_COMPLETE_SCHED"],
            },
            {
                "alignment": 'center',
                "dataField": 'planner',
                "caption":   lang["PLANNER"],
            },
            {
                "alignment": 'center',
                "dataField": 'subjobNum',
                "caption":   lang["SUBJOB_NUMBER"],
            },
            {
                "alignment": 'center',
                "dataField": 'customerId',
                "caption":   lang["CUSTOMER"],
            },
            {
                "alignment": 'center',
                "dataField": 'woOffset',
                "caption":   lang["WORKORDER_OFFSET"],
            },
            {
                "alignment": 'center',
                "dataField": 'partStdCost',
                "caption":   lang["PART_STANDARD_COST"],
            },
            {
                "alignment": 'center',
                "dataField": 'actualCost',
                "caption":   lang["ACTUAL_COST"],
            },
            {
                "alignment": 'center',
                "dataField": 'totalIncurredCost',
                "caption":   lang["TOTAL_INCUR_COST"],
            },
            {
                "alignment": 'center',
                "dataField": 'workOrderType',
                "caption":   lang["WORK_ORDER_TYPE"],
            },
            {
                "alignment": 'center',
                "dataField": 'acctClassCode',
                "caption":   lang["ACCT_CLASS_CODE"],
            },
            {
                "alignment": 'center',
                "dataField": 'configEffDate',
                "caption":   lang["CONF_EFFECTIVE_DATE"],
            },
            {
                "alignment": 'center',
                "dataField": 'bomConfigId',
                "caption":   lang["BOM_CONF_ID"],
            },
            {
                "alignment": 'center',
                "dataField": 'productGroup',
                "caption":   lang["PRODUCT_GROUP"],
            },
            {
                "alignment": 'center',
                "dataField": 'productSubgroup',
                "caption":   lang["PROD_SUB_GROUP"],
            },
            {
                "alignment": 'center',
                "dataField": 'fracasIdentifier',
                "caption":   lang["FRACAS_IDENTIFIER"],
            },
            {
                "alignment": 'center',
                "dataField": 'workSupervisor',
                "caption":   lang["WORK_SUPERVISOR"],
            },
            {
                "alignment": 'center',
                "dataField": 'templateRouterCodeUsed',
                "caption":   lang["ROUTE_TEMPLATE"],
            },
            {
                "alignment": 'center',
                "dataField": 'templateRouteRevUsed',
                "caption":   lang["ROUTE_TEMPLATE_REV"],
            },
            {
                "alignment": 'center',
                "dataField": 'templateRouteNumberUsed',
                "caption":   lang["ROUTE_TEMPLATE_NUM"],
            },
            {
                "alignment": 'center',
                "dataField": 'woRoutingTemplate',
                "caption":   lang["WO_TEMPLATE"],
            },
            {
                "alignment": 'center',
                "dataField": 'woRoutingTemplateRev',
                "caption":   lang["WO_TEMPLATE_REV"],
            },
            {
                "alignment": 'center',
                "dataField": 'routeRev',
                "caption":   lang["ROUTE_HEADER_REV"],
            },
            {
                "alignment": 'center',
                "dataField": 'whoModifiedRouting',
                "caption":   lang["ROUTE_REV_BY"],
            },
            {
                "alignment": 'center',
                "dataField": 'dateModifiedRouting',
                "caption":   lang["ROUTE_REV_DATE"],
            },
            {
                "alignment": 'center',
                "dataField": 'routingFromHost',
                "caption":   lang["ROUTE_FROM_HOST"],
            },
            {
                "alignment": 'center',
                "dataField": 'mrpRouteRev',
                "caption":   lang["MRP_REVISION"],
            },
            {
                "alignment": 'center',
                "dataField": 'repairNumber',
                "caption":   lang["REPAIR_NUMBER"],
            },
            {
                "alignment": 'center',
                "dataField": 'hostOrganization',
                "caption":   lang["ORGANIZATION"],
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"],
            },
            {
                "alignment": 'center',
                "dataField": 'routeType',
                "caption":   lang["ROUTING_TYPE"],
            },
            {
                "alignment": 'center',
                "dataField": 'routeReleased',
                "caption":   lang["ROUTE_RELEASED"],
            },
            {
                "alignment": 'center',
                "dataField": 'planNumber',
                "caption":   lang["MFG_PLAN_NUMBER"],
            },
            {
                "alignment": 'center',
                "dataField": 'planRevision',
                "caption":   lang["MFG_PLAN_REVISION"],
            },
            {
                "alignment": 'center',
                "dataField": 'opcodeRevision',
                "caption":   lang["OPERATION_CODE_REVISION"],
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   lang["LOT_CODE"],
            },

            {
                "alignment": 'center',
                "dataField": 'projectPriorityRating',
                "caption":   lang["PROJECT_PRIORITY_RATING"],
            },
            {
                "alignment": 'center',
                "dataField": 'prioritySequence',
                "caption":   lang["PRIORITY_SEQ"],
            },
            {
                "alignment": 'center',
                "dataField": 'hostWorkOrderPriority',
                "caption":   lang["HOST_WORK_ORDER_PRIORITY"],
            },
            {
                "alignment":    'center',
                "dataField":    'operator',
                "caption":      lang["OPERATOR_ASSIGNED"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'operationStatus',
                "caption":      lang["OPERATION_STATUS"],
               "setCellValue": function (rowData, value, currentRowData) {
                    var newValue = (value ? value : '');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang["STEP_ORDER"],
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderDesc',
                "caption":   lang["STEP_ORDER_DESC"],
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang["OPERATION_CODE"],
            },
            {
                "alignment": 'center',
                "dataField": 'operationDesc',
                "caption":   lang["OPERATION_DESC"],
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang["SUB_STEP_ORDER"],
            },
            {
                "alignment": 'center',
                "dataField": 'qtyMfg',
                "caption":   lang["MFG_COMPLETION_QTY"],
            },
            {
                "alignment": 'center',
                "dataField": 'qtyAccepted',
                "caption":   lang["ACCEPTED_QTY"],
            },
            {
                "alignment": 'center',
                "dataField": 'qtyScrap',
                "caption":   lang["SCRAPPED_QTY"],
            },
            {
                "alignment": 'center',
                "dataField": 'qtyNcr',
                "caption":   lang["NCR_QTY"],
            },

            {
                "alignment":          'center',
                "dataField":          'opControlInspection',
                "caption":            lang["INSPECTION"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlInspection == 'T' || data.opControlInspection == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'opControlManufacturing',
                "caption":            lang["MANUFACTURING"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlManufacturing == 'T' || data.opControlManufacturing == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'opControlOsp',
                "caption":            lang["OSP"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlOsp == 'T' || data.opControlOsp == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'reworkStep',
                "caption":            lang["REWORK_STEP"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.reworkStep == 'T' || data.reworkStep == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment": 'center',
                "dataField": 'reworkType',
                "caption":   lang["REWORK_TYPE"],
            },
            {
                "alignment": 'center',
                "dataField": 'proccessCode',
                "caption":   lang["PROCESS_CODE"],
            },
            {
                "alignment": 'center',
                "dataField": 'deptCode',
                "caption":   lang["DEPARTMENT_CODE"],
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "caption":   lang["WORK_CENTER"],
            },
            {
                "alignment": 'center',
                "dataField": 'operationHours',
                "caption":   lang["OPERATION_HOURS"],
            },
            {
                "alignment": 'center',
                "dataField": 'altOperation',
                "caption":   lang["ALTERNATE_OPERATION"],
            },
            {
                "alignment": 'center',
                "dataField": 'whoModifiedStep',
                "caption":   lang["REVISED_BY"],
            },
            {
                "alignment": 'center',
                "dataType":  'datetime',
                "dataField": 'dateModifiedStep',
                "caption":   lang["DATE_REVISED"],
            },
            {
                "alignment": 'center',
                "dataField": 'nextOperation',
                "caption":   lang["NEXT_OPERATION"],
            },
            {
                "alignment": 'center',
                "dataField": 'lastOperation',
                "caption":   lang["LAST_OPERATION"],
            },
            {
                "alignment": 'center',
                "dataField": 'lastStepOrder',
                "caption":   lang["LAST_STEP_ORDER"],
            },
            {
                "alignment": 'center',
                "dataField": 'lastSubStepOrder',
                "caption":   lang["LAST_SUB_STEP_ORDER"],
            },
            {
                "alignment": 'center',
                "dataField": 'nextStepOrder',
                "caption":   lang["NEXT_STEP_ORDER"],
            },
            {
                "alignment": 'center',
                "dataField": 'nextSubStepOrder',
                "caption":   lang["NEXT_SUB_STEP_ORDER"],
            },
            {
                "alignment": 'center',
                "dataField": 'mfgPercentageCmplt',
                "caption":   lang["MFG_PERCENTAGE_COMPLETE"],
            },
            {
                "alignment": 'center',
                "dataField": 'stepQty',
                "caption":   lang["STEP_QUANTITY"]

            },
            {
                "alignment":          'center',
                "dataField":          'openNcCount',
                "caption":            lang["OPEN_NC"],
                "dataType":           "boolean",
                "calculateCellValue": (rowData) => {
                    return (rowData.openNcCount && rowData.openNcCount > 0 ) ? true : false;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'nextWorkCenter',
                "caption":   lang["NEXT_WORK_CENTER"],
            },
            {
                "alignment":          'center',
                "dataField":          'batchNumber',
                "caption":            lang['BATCH_NUMBER']
            },
            {
                "alignment":          'center',
                "dataField":          'dataCapture',
                "caption":            lang['DATA_CAPTURE'],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    return data.dataCapture == 'T' || data.dataCapture === true;
                }
            }
        ];
        return columns;
    }

    getTimeDurationControlColumn(scope: SfeListComponent): TipGridColumn {
        return {
            "alignment":      'center',
            "dataField":      'timeDurationControl',
            "allowFiltering": false,
            "allowSorting":   false,
            "allowGrouping":  false,
            "cellTemplate":   (container, options) => {
                if (options.data.operationStatus !== "C"
                    && options.data.customDataSegments?.startTime && !options.data.customDataSegments.startTime.elementValue) {
                    $('<button type="button" class="btn btn-sm btn-default">Start</button>').on('dxclick', function (evt) {
                        evt.stopPropagation();
                        scope.startStampClick(options.data);
                    }).appendTo(container);
                } else if (options.data.operationStatus !== "C"
                    && options.data.customDataSegments?.startTime?.elementValue
                    && options.data.customDataSegments.endTime && !options.data.customDataSegments.endTime.elementValue) {
                    $('<button type="button" class="btn btn-sm btn-default">Stop</button>').on('dxclick', function (evt) {
                        evt.stopPropagation();
                        scope.stopStampClick(options.data);
                    }).appendTo(container);
                }
            }
        };
    }

    saveCustomElementDataForSn ( request: CustomElementSaveRequestDto ) {
        return this.angularDataService.saveCustomElementDataForSn( request ).pipe(map(response => response.body));
    }

    startWorkOrderOperation ( request: UpdateWorkOrderOperationStepsRequestDTO ) {
        return this.angularDataService.startWorkOrderOperation( request ).pipe(map(response => response.body));
    }
}
