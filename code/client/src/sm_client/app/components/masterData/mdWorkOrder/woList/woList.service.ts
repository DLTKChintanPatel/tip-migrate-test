import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { MassUpdateOrSaveSfePriorityRequsetDTO } from "src/sm_client/app/common/dataservice/dto/massUpdateOrSaveSfePriorityRequsetDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { convertPartialDisplayValueToDbValues,createMultiValueFilterExpression } from "src/sm_client/app/utils/filterExpressionEvaluatorUtil";

@Injectable({
    providedIn: 'root'
})
export class WOListService {

    constructor(private angularDataService: AngularDataService) {};

    getListGridColumns(lang, isBUOracleERPIntegrated) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'orderQty',
                "caption":   lang.ORDER_QTY
            },
            {
                "alignment":          'center',
                "dataField":          'workOrderStatus',
                "caption":            lang.WO_STATUS,
                //This function will be reformed to a util in migration time
                "calculateCellValue": function (data){
                    return WOListService.calcCellValue(data,lang);
                },
                "calculateFilterExpression": function (filterValue, selectedFilterOperation,target){
                    return WOListService.calculateFilterExp(filterValue, selectedFilterOperation,this.dataField,lang)
                }
            },
            {
                "alignment": 'center',
                "dataField": 'priority',
                "caption":   lang.SFE_PRIORITY
            },
            {
                "alignment": 'center',
                "dataField": 'woPriority',
                "caption":   lang.WORK_ORDER_PRIORITY
            },
            {
                "alignment": 'center',
                "dataField": 'adddate',
                "dataType":  'date',
                "caption":   lang.DATE_ADDED_TO_SYSTEM
            },
            {
                "alignment": 'center',
                "dataField": 'jobdate',
                "dataType":  'date',
                "caption":   lang.DATE_RELEASED
            },
            {
                "alignment": 'center',
                "dataField": 'schCompleteDate',
                "dataType":  'date',
                "caption":   lang.DATE_COMPLETE_SCHED
            },
            {
                "alignment": 'center',
                "dataField": 'snPattern',
                "caption":   lang.SN_PATTERN_FORMAT
            },
            {
                "alignment": 'center',
                "dataField": 'project',
                "caption":   lang.PROJECT
            },
            {
                "alignment": 'center',
                "dataField": 'contract',
                "caption":   lang.CONTRACT
            },
            {
                "alignment": 'center',
                "dataField": 'planner',
                "caption":   lang.PLANNER
            },
            {
                "alignment": 'center',
                "dataField": 'subjobNum',
                "caption":   lang.SUB_JOB_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'customerId',
                "caption":   lang.CUSTOMER
            },
            {
                "alignment": 'center',
                "dataField": 'woOffset',
                "caption":   lang.WORKORDER_OFFSET
            },
            {
                "alignment": 'center',
                "dataField": 'workOrderType',
                "caption":   lang.WORK_ORDER_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'configEffDate',
                "caption":   lang.CONF_EFFECTIVE_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'bomConfigId',
                "caption":   lang.BOM_CONF_ID
            },
            {
                "alignment": 'center',
                "dataField": 'productGroup',
                "caption":   lang.PRODUCT_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'productSubgroup',
                "caption":   lang.PRODUCT_SUB_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'fracasIdentifier',
                "caption":   lang.FRACAS_IDENTIFIER
            },
            {
                "alignment": 'center',
                "dataField": 'workSupervisor',
                "caption":   lang.WORK_SUPERVISOR
            },
            {
                "alignment": 'center',
                "dataField": 'templateRouteCodeUsed',
                "caption":   lang.TEMPLATE_ROUTE_CODE_USED  // TFS-2506375: Re-labeled from "Routing Template Used" to "Template Route Code used"
            },
            //  TFS-2506375: Removed 'Routing Template Revision' column from List Tab
            //{
            //     "alignment": 'center',
            //     "dataField": 'templateRouteRevUsed',
            //     "caption":   lang.ROUTE_TEMPLATE_REV
            // },
            {
                "alignment": 'center',
                "dataField": 'routeType',
                "caption":   lang.ROUTING_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'templateRouteNumberUsed',
                "caption":   lang.ROUTE_TEMPLATE_NUM
            },
            {
                "alignment": 'center',
                "dataField": 'workOrderTemplateUsed',  // TFS-2506375: Renamed from woRoutingTemplate
                "caption":   lang.WORK_ORDER_TEMPLATE_USED
            },
            // TFS-2506375: Removed 'Work Order Template Revision' column from List Tab
            // {
            //     "alignment": 'center',
            //     "dataField": 'woRoutingTemplateRev',
            //     "caption":   lang.WO_TEMPLATE_REV
            // },
            {
                "alignment": 'center',
                "dataField": '', // FInd value
                "caption":   lang.ROUTING_HEADER_REVISED
            },
            {
                "alignment": 'center',
                "dataField": '', //Find Value
                "caption":   lang.ROUTE_REV_DATE
            },
            {
                "alignment": 'center',
                "dataField": '', //Find Value
                "caption":   lang.ROUTE_REV_BY
            },
            {
                "alignment": 'center',
                "dataField": 'routingRevision',  // TFS-2506375: Renamed from mrpRouteRev
                "caption":   lang.ROUTING_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'acctClassCode',
                "caption":   lang.ACCT_CLASS_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'repairNumber',
                "caption":   lang.REPAIR_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'hostOrganization',
                "caption":   lang.ORGANIZATION
            },
            {
                "alignment": 'center',
                "dataField": 'routingFromHost',
                "caption":   lang.FROM_HOST
            },
            {
                "alignment": 'center',
                "dataField": 'warehouse',
                "caption":   lang.WAREHOUSE
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'planNumber',
                "caption":   lang.PLAN_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'planRevision',
                "caption":   lang.PLAN_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'alternate',
                "caption":   lang.ALTERNATE
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   lang.LOT_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'projectPriorityRating',
                "caption":   lang.PROJECT_PRIORITY_RATING
            },
            {
                "alignment": 'center',
                "dataField": 'prioritySequence',
                "caption":   lang.PRIORITY_SEQ
            },
            {
                "alignment": 'center',
                "dataField": 'hostWorkOrderPriority',
                "caption":   lang.HOST_WORK_ORDER_PRIORITY
            },
            {
                "alignment": 'center',
                "dataField": 'bldInvtAbbrv',
                "caption":   lang.DEFAULT_BUILD
            },
            {
                "alignment": 'center',
                "dataField": 'sasyInvtAbbrv',
                "caption":   lang.SUBASSEMBLY
            },
            {
                "alignment": 'center',
                "dataField": 'rmInvtAbbrv',
                "caption":   lang.RAW_MATERIAL
            },
            {
                "alignment": 'center',
                "dataField": 'csInvtAbbrv',
                "caption":   lang.COMMON_STOCK
            },
            {
                "alignment": 'center',
                "dataField": 'bldProjAbbvr',
                "caption":   lang.PROJECT_ABBREV
            },
            {
                "alignment": 'center',
                "dataField": 'dateModifiedRouting',
                "caption":   lang.DATE_REVISED,
                "dataType": 'datetime'
            }
        ];
        if (!isBUOracleERPIntegrated) {
            columns.push({
                "alignment": 'center',
                "dataField": 'routeReleased',
                "caption":   lang.ROUTING_RELEASED
            });
        }

        return columns;
    }

    massUpdateWorkOrderSfePriority(params: MassUpdateOrSaveSfePriorityRequsetDTO) {
        return this.angularDataService.massUpdateWorkOrderSfePriority(params).pipe(
            map(response => response.body)
        );
    }
    private static calcCellValue(data, lang) {
        switch (data.workOrderStatus) {
            case "REL":
                return lang.RELEASED;
            case "WIP":
                return lang.STARTED;
            case "CMP":
                return lang.COMPLETE;
            case "CLS":
                return lang.CANCELLED;
            default:
                return "";
        }
    }
    private static convertDisplayValueToDbValue(displayValue: string, lang: any): string {
        switch (displayValue.toLowerCase()) {
            case lang.RELEASED.toLowerCase():
                return "REL";
            case lang.STARTED.toLowerCase():
                return "WIP";
            case lang.COMPLETE.toLowerCase():
                return "CMP";
            case lang.CANCELLED.toLowerCase():
                return "CLS";
            default:
                return displayValue.toLowerCase();
        }
    }
    private static calculateFilterExp(filterValue, selectedFilterOperation, dataField, lang) {
                    const statusMappings = [
                        { display: lang.RELEASED, db: "REL" },
                        { display: lang.STARTED, db: "WIP" },
                        { display: lang.COMPLETE, db: "CMP" },
                        { display: lang.CANCELLED, db: "CLS" }
                    ];
                    const operation = selectedFilterOperation || "=";
                    if (['>', '>=', '<', '<='].includes(operation)) {
                        const dbValue =WOListService.convertDisplayValueToDbValue(filterValue, lang);
                        return [dataField, operation, dbValue];
                    }
                    if (['<>', '!=', 'notequal'].includes(operation)) {
                        const dbValue = WOListService.convertDisplayValueToDbValue(filterValue, lang);
                        // If it's a display value that got converted, use the DB value
                        if (dbValue !== filterValue) {
                            return [dataField, '<>', dbValue];
                        }
                        // If no conversion happened, it might be a partial match, handle all possible DB values
                        // const allDbValues = ['REL', 'WIP', 'CMP', 'CLS'];
                        const exactMatch = WOListService.convertDisplayValueToDbValue(filterValue, lang);
                        if (exactMatch !== filterValue) {
                            // Exact display value match found
                            return [dataField, '<>', exactMatch];
                        } else {
                            // No exact match, treat as partial and exclude all matching DB values
                            const matchingDbValues = convertPartialDisplayValueToDbValues(filterValue, 'contains', lang,statusMappings);
                            if (matchingDbValues.length > 0) {
                                return createMultiValueFilterExpression(dataField, 'notcontains', matchingDbValues);
                            } else {
                                // No matches at all, return true (show all records)
                                return [dataField, '<>', ""];
                            }
                        }
                    }

                    // Handle text-based operations that might need partial matching
                    if (['contains', 'notcontains', 'startswith', 'endswith'].includes(operation)) {
                        const matchingDbValues = convertPartialDisplayValueToDbValues(filterValue, operation, lang, statusMappings);
                        return createMultiValueFilterExpression(dataField, operation, matchingDbValues);
                    }

                    // Handle equality operations
                    if (['=', '==', 'equal'].includes(operation)) {
                        const dbValue = WOListService.convertDisplayValueToDbValue(filterValue, lang);
                        return [dataField, operation, dbValue];
                    }

                    // Default case
                    const dbValue = WOListService.convertDisplayValueToDbValue(filterValue, lang);
                    return [dataField, operation, dbValue];
                }

//     private static convertPartialDisplayValueToDbValues(filterValue: string, operation: string, lang: any, statusMappings:any): string[] {

//         const matchingValues: string[] = [];
//         const lowerFilterValue = filterValue.toLowerCase();

//         statusMappings.forEach(mapping => {
//             const lowerDisplayValue = mapping.display.toLowerCase();
//             let matches = false;

//             switch (operation) {
//                 case 'contains':
//                 case 'notcontains':
//                     matches = lowerDisplayValue.includes(lowerFilterValue);
//                     break;
//                 case 'startswith':
//                     matches = lowerDisplayValue.startsWith(lowerFilterValue);
//                     break;
//                 case 'endswith':
//                     matches = lowerDisplayValue.endsWith(lowerFilterValue);
//                     break;
//                 default:
//                     matches = mapping.display === filterValue;
//             }

//             if (matches) {
//                 matchingValues.push(mapping.db);
//             }
//         });

//         return matchingValues;
//     }

//   private static createMultiValueFilterExpression(dataField: string, operation: string, dbValues: string[]): any {
//       if (dbValues.length === 0) {
//           return [dataField, "=", "___NO_MATCH___"];
//       }

//       if (dbValues.length === 1) {
//           const finalOperation = operation === 'notcontains' ? '<>' : '=';
//           return [dataField, finalOperation, dbValues[0]];
//       }

//       // Multiple matches - build OR/AND expressions manually
//       if (operation === 'notcontains') {
//           // For notcontains, none of the values should match (AND logic)
//           // Build: field <> value1 AND field <> value2 AND field <> value3
//           let result: any = [dataField, '<>', dbValues[0]];
//           for (let i = 1; i < dbValues.length; i++) {
//               result = [result, 'and', [dataField, '<>', dbValues[i]]];
//           }
//           return result;
//       } else {
//           // For contains/startswith/endswith, any of the values can match (OR logic)
//           // Build: field = value1 OR field = value2 OR field = value3
//           let result: any = [dataField, '=', dbValues[0]];
//           for (let i = 1; i < dbValues.length; i++) {
//               result = [result, 'or', [dataField, '=', dbValues[i]]];
//           }
//           return result;
//       }
//   }
}