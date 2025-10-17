import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TraceElemTransactionsQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/traceElemTransactionsQueryRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class SerialNumAssignmentsTransactionsService {
    
    constructor(private angularDataService: AngularDataService) {
    }

    getTraceElemTransactionsQueryResult(params: TraceElemTransactionsQueryRequestDTO) {
        return this.angularDataService.getTraceElemTransactionsQueryResult(params).pipe(map(response => response.body ));
    }

    getListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'snsn',
                "caption":   lang["SEQUENCE_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'serialnum',
                "caption":   lang["SERIAL_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'defectQty',
                "caption":   lang["DEFECT_QUANTITY"]
            },
            {
                "alignment": 'center',
                "dataField": 'defectnum',
                "caption":   lang["DEFECT_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'retestInsp',
                "caption":   lang["RETEST_INSPECTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang["PART_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'partRev',
                "caption":   lang["PART_REVISION"]
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang["WORK_ORDER"]
            },
            {
                "alignment": 'center',
                "dataField": 'operator',
                "caption":   lang["OPERATOR"]
            },
            {
                "alignment": 'center',
                "dataField": 'opdatetime',
                "caption":   lang["DATE_OF_OPERATION"],
                "dataType":  'datetime'
            },
            {
                "alignment": 'center',
                "dataField": 'ncsn',
                "caption":   lang["NC_SEQUENCE_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncnumber',
                "caption":   lang["NC_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang["REVISED_BY"],
                //  cellTemplate: (container, options) => {
                //      if(options.data.whoModified) {
                //          container.append(`${options.data.whoModified} `);
                //          container.append($compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownRevisedBy(${options.rowIndex})"></i>`)($scope));
                //      }
                //  }
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption":   lang["DATE_REVISED"],
                "dataType":  'datetime'
            },
            {
                "alignment": 'center',
                "dataField": 'operation',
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
                "dataField": 'queTimeHrs',
                "caption":   lang["ELAPSED_TIME"]
            },
            {
                "alignment": 'center',
                "dataField": 'operresp',
                "caption":   lang["OPERATOR_RESPONSIBLE"],
                //  cellTemplate: (container, options) => {
                //      if(options.data.operresp) {
                //          container.append(`${options.data.operresp} `);
                //          container.append($compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownOperatorResponsible(${options.rowIndex})"></i>`)($scope));
                //      }
                //  }
            },
            {
                "alignment": 'center',
                "dataField": 'nextOperation',
                "caption":   lang["NEXT_OPERATION"]
            },
            {
                "alignment": 'center',
                "dataField": 'nextOperationStepOrder',
                "caption":   lang["NEXT_OPERATION_STEP_ORDER"]
            },
            {
                "alignment": 'center',
                "dataField": 'nextOperationStepOrderSub',
                "caption":   lang["NEXT_OPERATION_SUB_STEP_ORDER"]
            },
            {
                "alignment": 'center',
                "dataField": 'prevWorkOrder',
                "caption":   lang["PREVIOUS_WORK_ORDER"]
            },
            {
                "alignment": 'center',
                "dataField": 'designate',
                "caption":   lang["REFERENCE_DESIGNATOR"]
            },
            {
                "alignment": 'center',
                "dataField": 'component',
                "caption":   lang["COMPONENT_PART_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'compvend',
                "caption":   lang["COMPONENT_SUPPLIER"]
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang["SITE_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'inspectPartRevision',
                "caption":   lang["INSPECTION_PART_REVISION"]
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "caption":   lang["WORK_CENTER"]
            },
            {
                "alignment": 'center',
                "dataField": 'factoryCode',
                "caption":   lang["FACTORY_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'locateCode',
                "caption":   lang["LOCATION_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang["REVISION"]
            },
            {
                "alignment": 'center',
                "dataField": 'storedUid',
                "caption":   lang["STORED_UID"]
            },
            {
                "alignment": 'center',
                "dataField": 'concatenatedUid',
                "caption":   lang["CONCATENATED_UID"]
            },
            {
                "alignment": 'center',
                "dataField": 'dateCode',
                "caption":   lang["DATE_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   lang["LOT_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'heatCode',
                "caption":   lang["HEAT_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'traceCode',
                "caption":   lang["TRACE_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'dateCodeQuantity',
                "caption":   lang["QUANTITY"]
            },
            //  {
            //      alignment: 'center',
            //      dataField: 'itemType',
            //      caption: lang["ITEM_TYPE"]
            //  },
            {
                "alignment": 'center',
                "dataField": 'project',
                "caption":   lang["WORK_ORDER_PROJECTS"]
            },
            {
                "alignment": 'center',
                "dataField": 'templateRouterCodeUsed',
                "caption":   lang["WORK_ORDER_ROUTING_TEMPLATE_USED"]
            },
            {
                "alignment": 'center',
                "dataField": 'templateRouteRevUsed',
                "caption":   lang["WORK_ORDER_ROUTING_TEMPLATE_REVISION"]
            },
            {
                "alignment": 'center',
                "dataField": 'planner',
                "caption":   lang["WORK_ORDER_PLANNER"]
            },
            {
                "alignment": 'center',
                "dataField": 'jobDate',
                "dataType":  'date',
                "caption":   lang["WORK_ORDER_DATE_RELEASED"]
            },
            {
                "alignment": 'center',
                "dataField": 'schCompleteDate',
                "dataType":  'date',
                "caption":   lang["WORK_ORDER_DATE_COMPLETION_SCHEDULED"]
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
                "caption":   lang["WORK_ORDER_PRIORITY"]
            },
            {
                "alignment": 'center',
                "dataField": 'opcodeRevision',
                "caption":   lang["OPERATION_CODE_REVISION"]
            },
            {
                "alignment": 'center',
                "dataField": 'opControlInspection',
                "caption":   lang["INSPECTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'opControlManufacturing',
                "caption":   lang["MANUFACTURING"]
            },
            {
                "alignment": 'center',
                "dataField": 'opControlOsp',
                "caption":   lang["OSP"]
            },
            {
                "alignment": 'center',
                "dataField": 'workShift',
                "caption":   lang["WORK_SHIFT"]
            },
            {
                "alignment": 'center',
                "dataField": 'batchNumber',
                "caption":   lang["BATCH_NUMBER"]
            }
        ];

        return columns;
    }
}
