// LINT_TAG E9D4112343945CE370978CE132F27249D71BC5D45B61C532D107421DCF0EE60F
'use strict';
import $log from 'hlog';
import {Injectable} from "@angular/core";
import {AngularDataService} from "../../../common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {InspectListRequestDTO} from "../../../common/dataservice/dto/inspectListRequestDTO.model";
import {QueryRequestDTO} from "../../../common/dataservice/dto/queryRequestDTO.model";
import { TipGridColumn } from '../../tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class ipInspectListService {
    constructor ( public angularDataService: AngularDataService) {}

    getIpInspectionListing ( params: InspectListRequestDTO ) {
        return this.angularDataService.getIpInspectList(params).pipe(
            map(response => response.body)
        );
    }

    queryIpList(params: QueryRequestDTO) {
        return this.angularDataService.queryIPInspectList(params).pipe(
            map(response => response.body)
        );
    }

    getIpInspectListColumns ( lang ) {
        let columns: TipGridColumn[] = [
            {
                "alignment": "center",
                "dataField": 'dateInsp',
                "dataType":  "date",
                "format":    'MM/dd/yyyy hh:mm a',
                "caption":   lang.DATE_INSPECTION_STARTED
            },
            {
                "alignment": "center",
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": "center",
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": "center",
                "dataField": 'partDesc',
                "caption":   lang.PART_DESCRIPTION
            },
            {
                "alignment": "center",
                "dataField": 'partRevision',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": "center",
                "dataField": 'partCriticalityCode',
                "caption":   lang.PART_CRITICALITY_CODE
            },
            {
                "alignment": "center",
                "dataField": 'partCriticalityDesc',
                "caption":   lang.PART_CRITICALITY_DESC
            },
            {
                "alignment": "center",
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": "center",
                "dataField": 'stepOrder',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": "center",
                "dataField": 'stepOrderSub',
                "caption":   lang.SUB_STEP_ORDER
            },
            {
                "alignment": "center",
                "dataField": 'programCode',
                "caption":   lang.PROGRAM_CODE
            },
            {
                "alignment": "center",
                "dataField": 'workCenter',
                "caption":   lang.WORK_CENTER
            },
            {
                "alignment": "center",
                "dataField": 'lotQty',
                "caption":   lang.INSPQTY
            },
            {
                "alignment": "center",
                "dataField": 'commRefNum',
                "caption":   lang.COMMODITY_CODE
            },
            {
                "alignment":    "center",
                "dataField":    'orderDate',
                "dataType":  "date",
                "caption":      lang.DATE_RELEASED,
                "cellTemplate": ( cellElement, options ) => {
                    const container = $(cellElement);
                    container[0].innerText = options.data?.orderDate;
                    if ( options.data?.orderDate == "12/30/1899" ) {
                        container[0].innerText = "";
                    }
                }
            },
            {
                "alignment":    "center",
                "dataField":    'dueDate',
                "dataType":  "date",
                "caption":      lang.DATE_COMPLETE_SCHED,
                "cellTemplate": ( cellElement, options ) => {
                    const container = $(cellElement);
                    container[0].innerText = options.data?.dueDate;
                    if ( options.data?.dueDate == "12/30/1899" ) {
                        container[0].innerText = "";
                    }
                }
            },
            {
                "alignment": "center",
                "dataField": 'location',
                "caption":   lang.LOCATION_CODE
            },
            {
                "alignment": "center",
                "dataField": 'project',
                "caption":   lang.PROJECT
            },
            {
                "alignment": "center",
                "dataField": 'projectDesc',
                "caption":   lang.PROJECT_DESC
            },
            {
                "alignment": "center",
                "dataField": 'contract',
                "caption":   lang.CONTRACT
            },
            {
                "alignment": "center",
                "dataField": 'factoryCode',
                "caption":   lang.FACTORY_CODE
            },
            {
                "alignment": "center",
                "dataField": 'drawingRev',
                "caption":   lang.DRAWING_REVISION
            },
            {
                "alignment": "center",
                "dataField": 'iptype',
                "caption":   lang.INSPECTION_TYPE
            },
            {
                "alignment": "center",
                "dataField": 'partGroup',
                "caption":   lang.PART_GROUP
            },
            {
                "alignment": "center",
                "dataField": 'qtyAccepted',
                "caption":   lang.QUANTITY_ACCEPTED
            },
            {
                "alignment": "center",
                "dataField": 'qtyScrap',
                "caption":   lang.QUANTITY_SCRAPPED
            },
            {
                "alignment": "center",
                "dataField": 'qtyMrb',
                "caption":   lang.QUANTITY_NCR
            },
            {
                "alignment": "center",
                "dataField": 'country',
                "caption":   lang.COUNTRY_ORIGIN
            },
            {
                "alignment": "center",
                "dataField": 'dateCompleted',
                "dataType":  'date',
                "caption":   lang.DATE_INSP_COMPLETE
            },
            {
                "alignment": "center",
                "dataField": 'hostOrderNumber',
                "caption":   lang.HOST_ORDER_NUMBER
            },
            {
                "alignment": "center",
                "dataField": 'ipsn',
                "caption":   lang.IPSN
            },
            {
                "alignment": "center",
                "dataField": 'inspStatus',
                "caption":   lang.STATUS
            },
            {
                "alignment": "center",
                "dataField": 'currentOperation',
                "caption":   lang.CURRENT_OPERATION
            },
            {
                "alignment": "center",
                "dataField": 'currentOperDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": "center",
                "dataField": 'drawingNumber',
                "caption":   lang.DRAWING_NUMBER
            },
            {
                "alignment": "center",
                "dataField": 'supplierPartNumber',
                "caption":   lang.SUPPLIER_PART_NUMBER
            },
            {
                "alignment": "center",
                "dataField": 'mfgProcessRef',
                "caption":   lang.MFG_PROCESS_REF
            },
            {
                "alignment": "center",
                "dataField": 'mfgPartNumber',
                "caption":   lang.MFG_PART_NUMBER
            },
            {
                "alignment": "center",
                "dataField": 'partPlanner',
                "caption":   lang.PLANNER
            },
            {
                "alignment": "center",
                "dataField": 'isKeyDataModified',
                "caption":   lang.KEY_DATA_MOD
            },
            {
                "alignment": "center",
                "dataField": 'checkedOut',
                "caption":   lang.CHECKED_OUT
            },
            {
                "alignment": "center",
                "dataField": 'checkedOutBy',
                "caption":   lang.CHECKED_OUT_BY
            },
            {
                "alignment": "center",
                "dataField": 'copiedOffline',
                "caption":   lang.COPIED_OFFLINE
            },
            {
                "alignment": "center",
                "dataField": 'warehouse',
                "caption":   lang.WAREHOUSE
            },
            {
                "alignment": "center",
                "dataField": 'reinspect',
                "caption":   lang.REINSPECTION
            },
            {
                "alignment": "center",
                "dataField": 'startedBy',
                "caption":   lang.STARTED_BY
            },
            {
                "alignment": "center",
                "dataField": 'inspBy',
                "caption":   lang.INSPECTED_BY
            },
            {
                "alignment": "center",
                "dataField": 'fracasIdentifier',
                "caption":   lang.FRACAS_IDENTIFIER
            },
            {
                "alignment": "center",
                "dataField": 'productGroup',
                "caption":   lang.PRODUCT_GROUP
            },
            {
                "alignment": "center",
                "dataField": 'productSubgroup',
                "caption":   lang.PRODUCT_SUB_GROUP
            },
            {
                "alignment": "center",
                "dataField": 'workSupervisor',
                "caption":   lang.WORK_SUPERVISOR
            },
            {
                "alignment": "center",
                "dataField": 'salesOrderNumber',
                "caption":   lang.SALES_ORDER_NUM
            },
            {
                "alignment": "center",
                "dataField": 'salesOrderLineNumber',
                "caption":   lang.SALES_ORDER_LINE
            },
            {
                "alignment": "center",
                "dataField": 'customerNumber',
                "caption":   lang.CUSTOMER_NUM
            },
            {
                "alignment": "center",
                "dataField": 'customerName',
                "caption":   lang.CUSTOMER_NAME
            },
            {
                "alignment": "center",
                "dataField": 'hostOrganization',
                "caption":   lang.HOST_ORGANIZATION
            },
            {
                "alignment": "center",
                "dataField": 'typeCode',
                "caption":   lang.IP_TYPE
            }
        ];

        return columns;
    }

}

