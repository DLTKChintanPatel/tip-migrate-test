// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { SnTransactionsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/snTransactionsRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class TraceableElementTransactionsListService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getTransactionsHistory(params: SnTransactionsRequestDTO) {
        return  this.angularDataService.getTransactionsHistory(params).pipe(
            map(response => response.body)
        )
    }

    getListGridColumns(lang) {
        let columns : Array<TipGridColumn> = [
          {
				"id":	'traceableElementTransactionsListGrid1',
              "alignment": 'center',
              "dataField": 'snsn',
              "caption":   lang.SEQUENCE_NUMBER
          },
          {
				"id":	'traceableElementTransactionsListGrid2',
              "alignment": 'center',
              "dataField": 'serialnum',
              "caption":   lang.SERIAL_NUMBER
          },
          {
				"id":	'traceableElementTransactionsListGrid3',
              "alignment": 'center',
              "dataField": 'defectQty',
              "caption":   lang.DEFECT_QUANTITY
          },
          {
				"id":	'traceableElementTransactionsListGrid4',
              "alignment": 'center',
              "dataField": 'defectnum',
              "caption":   lang.DEFECT_CODE
          },
          {
				"id":	'traceableElementTransactionsListGrid5',
              "alignment": 'center',
              "dataField": 'retestInsp',
              "caption":   lang.RETEST_INSPECTION
          },
          {
				"id":	'traceableElementTransactionsListGrid6',
              "alignment": 'center',
              "dataField": 'partNumber',
              "caption":   lang.PART_NUMBER
          },
          {
				"id":	'traceableElementTransactionsListGrid7',
              "alignment": 'center',
              "dataField": 'partRev',
              "caption":   lang.PART_REVISION
          },
          {
				"id":	'traceableElementTransactionsListGrid8',
              "alignment": 'center',
              "dataField": 'workOrder',
              "caption":   lang.WORK_ORDER
          },
          {
				"id":	'traceableElementTransactionsListGrid9',
              "alignment": 'center',
              "dataField": 'operator',
              "caption":   lang.OPERATOR,
              //  cellTemplate: (container, options) => {
              //      if(options.data.operator) {
              //          container.append(`${options.data.operator} `);
              //          container.append($compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownOperator(${options.rowIndex})"></i>`)($scope));
              //      }
              //  }
          },
          {
				"id":	'traceableElementTransactionsListGrid10',
              "alignment": 'center',
              "dataField": 'opdatetime',
              "caption":   lang.DATE_OF_OPERATION,
              "dataType":  'datetime'
          },
          {
				"id":	'traceableElementTransactionsListGrid11',
              "alignment": 'center',
              "dataField": 'ncsn',
              "caption":   lang.NC_SEQUENCE_NUMBER
          },
          {
				"id":	'traceableElementTransactionsListGrid12',
              "alignment": 'center',
              "dataField": 'ncnumber',
              "caption":   lang.NC_NUMBER
          },
          {
				"id":	'traceableElementTransactionsListGrid13',
              "alignment": 'center',
              "dataField": 'whoModified',
              "caption":   lang.REVISED_BY,
              //  cellTemplate: (container, options) => {
              //      if(options.data.whoModified) {
              //          container.append(`${options.data.whoModified} `);
              //          container.append($compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownRevisedBy(${options.rowIndex})"></i>`)($scope));
              //      }
              //  }
          },
          {
				"id":	'traceableElementTransactionsListGrid14',
              "alignment": 'center',
              "dataField": 'dateModified',
              "caption":   lang.DATE_REVISED,
              "dataType":  'datetime'
          },
          {
				"id":	'traceableElementTransactionsListGrid15',
              "alignment": 'center',
              "dataField": 'operation',
              "caption":   lang.OPERATION_CODE
          },
          {
				"id":	'traceableElementTransactionsListGrid16',
              "alignment": 'center',
              "dataField": 'stepOrder',
              "caption":   lang.STEP_ORDER
          },
          {
				"id":	'traceableElementTransactionsListGrid17',
              "alignment": 'center',
              "dataField": 'stepOrderSub',
              "caption":   lang.SUB_STEP_ORDER
          },
          {
				"id":	'traceableElementTransactionsListGrid18',
              "alignment": 'center',
              "dataField": 'queTimeHrs',
              "caption":   lang.ELAPSED_TIME
          },
          {
				"id":	'traceableElementTransactionsListGrid19',
              "alignment": 'center',
              "dataField": 'operresp',
              "caption":   lang.OPERATOR_RESPONSIBLE,
              //  cellTemplate: (container, options) => {
              //      if(options.data.operresp) {
              //          container.append(`${options.data.operresp} `);
              //          container.append($compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownOperatorResponsible(${options.rowIndex})"></i>`)($scope));
              //      }
              //  }
          },
          {
				"id":	'traceableElementTransactionsListGrid20',
              "alignment": 'center',
              "dataField": 'nextOperation',
              "caption":   lang.NEXT_OPERATION
          },
          {
				"id":	'traceableElementTransactionsListGrid21',
              "alignment": 'center',
              "dataField": 'nextOperationStepOrder',
              "caption":   lang.NEXT_OPERATION_STEP_ORDER
          },
          {
				"id":	'traceableElementTransactionsListGrid22',
              "alignment": 'center',
              "dataField": 'nextOperationStepOrderSub',
              "caption":   lang.NEXT_OPERATION_SUB_STEP_ORDER
          },
          {
				"id":	'traceableElementTransactionsListGrid23',
              "alignment": 'center',
              "dataField": 'prevWorkOrder',
              "caption":   lang.PREVIOUS_WORK_ORDER
          },
          {
				"id":	'traceableElementTransactionsListGrid24',
              "alignment": 'center',
              "dataField": 'designate',
              "caption":   lang.REFERENCE_DESIGNATOR
          },
          {
				"id":	'traceableElementTransactionsListGrid25',
              "alignment": 'center',
              "dataField": 'component',
              "caption":   lang.COMPONENT_PART_NUMBER
          },
          {
				"id":	'traceableElementTransactionsListGrid26',
              "alignment": 'center',
              "dataField": 'compvend',
              "caption":   lang.COMPONENT_SUPPLIER
          },
          {
				"id":	'traceableElementTransactionsListGrid27',
              "alignment": 'center',
              "dataField": 'siteCode',
              "caption":   lang.SITE_CODE
          },
          {
				"id":	'traceableElementTransactionsListGrid28',
              "alignment": 'center',
              "dataField": 'inspectPartRevision',
              "caption":   lang.INSPECTION_PART_REVISION
          },
          {
				"id":	'traceableElementTransactionsListGrid29',
              "alignment": 'center',
              "dataField": 'workCenter',
              "caption":   lang.WORK_CENTER
          },
          {
				"id":	'traceableElementTransactionsListGrid30',
              "alignment": 'center',
              "dataField": 'factoryCode',
              "caption":   lang.FACTORY_CODE
          },
          {
				"id":	'traceableElementTransactionsListGrid31',
              "alignment": 'center',
              "dataField": 'locateCode',
              "caption":   lang.LOCATION_CODE
          },
          {
				"id":	'traceableElementTransactionsListGrid32',
              "alignment": 'center',
              "dataField": 'revision',
              "caption":   lang.REVISION
          },
          {
				"id":	'traceableElementTransactionsListGrid33',
              "alignment": 'center',
              "dataField": 'storedUid',
              "caption":   lang.STORED_UID
          },
          {
				"id":	'traceableElementTransactionsListGrid34',
              "alignment": 'center',
              "dataField": 'concatenatedUid',
              "caption":   lang.CONCATENATED_UID
          },
          {
				"id":	'traceableElementTransactionsListGrid35',
              "alignment": 'center',
              "dataField": 'dateCode',
              "caption":   lang.DATE_CODE
          },
          {
				"id":	'traceableElementTransactionsListGrid36',
              "alignment": 'center',
              "dataField": 'lotCode',
              "caption":   lang.LOT_CODE
          },
          {
				"id":	'traceableElementTransactionsListGrid37',
              "alignment": 'center',
              "dataField": 'heatCode',
              "caption":   lang.HEAT_CODE
          },
          {
				"id":	'traceableElementTransactionsListGrid38',
              "alignment": 'center',
              "dataField": 'traceCode',
              "caption":   lang.TRACE_CODE
          },
          {
				"id":	'traceableElementTransactionsListGrid39',
              "alignment": 'center',
              "dataField": 'dateCodeQuantity',
              "caption":   lang.QUANTITY
          },
          //  {
          //      alignment: 'center',
          //      dataField: 'itemType',
          //      caption: lang.ITEM_TYPE
          //  },
          {
              "alignment": 'center',
              "dataField": 'project',
              "caption":   lang.WORK_ORDER_PROJECTS
          },
          {
				"id":	'traceableElementTransactionsListGrid40',
              "alignment": 'center',
              "dataField": 'templateRouterCodeUsed',
              "caption":   lang.WORK_ORDER_ROUTING_TEMPLATE_USED
          },
          {
				"id":	'traceableElementTransactionsListGrid41',
              "alignment": 'center',
              "dataField": 'templateRouteRevUsed',
              "caption":   lang.WORK_ORDER_ROUTING_TEMPLATE_REVISION
          },
          {
				"id":	'traceableElementTransactionsListGrid42',
              "alignment": 'center',
              "dataField": 'planner',
              "caption":   lang.WORK_ORDER_PLANNER
          },
          {
				"id":	'traceableElementTransactionsListGrid43',
              "alignment": 'center',
              "dataField": 'jobDate',
              "dataType":  'date',
              "caption":   lang.WORK_ORDER_DATE_RELEASED
          },
          {
				"id":	'traceableElementTransactionsListGrid44',
              "alignment": 'center',
              "dataField": 'schCompleteDate',
              "dataType":  'date',
              "caption":   lang.WORK_ORDER_DATE_COMPLETION_SCHEDULED
          },
          {
				"id":	'traceableElementTransactionsListGrid45',
              "alignment":          'center',
              "dataField":          'workOrderStatus',
              "caption":            lang.WORK_ORDER_STATUS,
              //This function will be reformed to a util in migration time
              "calculateCellValue": function (data) {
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
              },
          },
          {
              "alignment": 'center',
              "dataField": 'priority',
              "caption":   lang.WORK_ORDER_PRIORITY
          },
          {
              "alignment": 'center',
              "dataField": 'opcodeRevision',
              "caption":   lang.OPERATION_CODE_REVISION
          },
          {
              "alignment": 'center',
              "dataField": 'opControlInspection',
              "caption":   lang.INSPECTION
          },
          {
              "alignment": 'center',
              "dataField": 'opControlManufacturing',
              "caption":   lang.MANUFACTURING
          },
          {
              "alignment": 'center',
              "dataField": 'opControlOsp',
              "caption":   lang.OSP
          },
          // need more info
          // {
          //     alignment: 'center',
          //     dataField: '',
          //     caption: lang.BUYOFF_NC_NUMBER
          // },
          // {
          //     alignment: 'center',
          //     dataField: '',
          //     caption: lang.BUYOFF_NC_LINE
          // },
          // {
          //     alignment: 'center',
          //     dataField: '',
          //     caption: lang.BUYOFF_NC_QTY
          // },
          {
              "alignment": 'center',
              "dataField": 'workShift',
              "caption":   lang.WORK_SHIFT
          },
          {
              "alignment": 'center',
              "dataField": 'batchNumber',
              "caption":   lang.BATCH_NUMBER
          },
          {
              "alignment": 'center',
              "dataField": 'failureSn',
              "caption":   lang.FAILURE_SEQUENCE
          },
          {
              "alignment": 'center',
              "dataField": 'failureParent',
              "caption":   lang.FAILURE_PARENT
          },
          {
              "alignment": 'center',
              "dataField": 'failureGrouping',
              "caption":   lang.FAILURE_GROUP
          },
          {
              "alignment": 'center',
              "dataField": 'groupNumber',
              "caption":   lang.GROUP_NUMBER
          },
          {
              "alignment": 'center',
              "dataField": 'mfgPercentageCmplt',
              "caption":   lang.MFG_PERCENT_COMPLETE
          },
          {
			"id":	'traceableElementTransactionsListGrid29',
              "alignment": 'center',
              "dataField": 'nextWorkCenter',
              "caption":   lang.NEXT_WORK_CENTER
          },
          
        ]
        return columns;
    }
}

