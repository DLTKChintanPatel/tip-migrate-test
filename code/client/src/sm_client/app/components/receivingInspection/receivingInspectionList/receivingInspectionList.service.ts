'use strict';
import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { RIIdentificationRequestDTO } from "src/sm_client/app/common/dataservice/dto/rIIdentificationRequestDTO.model";
import { ReprocessForAutomationReqDTO } from "src/sm_client/app/common/dataservice/dto/reprocessForAutomationReqDTO.model";
import { QueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/queryRequestDTO.model";
import { RiMassReassignRequestDTO } from "src/sm_client/app/common/dataservice/dto/riMassReassignRequestDTO.model";
import { Observable } from "rxjs";
import { RIIdentificationRecordDTO } from "src/sm_client/app/common/dataservice/dto/rIIdentificationRecordDTO.model";

@Injectable({
    providedIn: 'root',
  })
export class ReceivingInspectionListService {
    constructor(private angularDataService: AngularDataService) {
    }

    getRIIdent(params: RIIdentificationRequestDTO): Observable<RIIdentificationRecordDTO> {
        return this.angularDataService.getRIIdent(params).pipe(map(result => result.body));
    }

    reProcessForAutomation(params: ReprocessForAutomationReqDTO) {
        return this.angularDataService.reProcessForAutomation(params).pipe(map(result => result.body));
    }

    queryRIList(params: QueryRequestDTO) {
        return this.angularDataService.queryRIList(params).pipe(map(result => result.body));
    }

    massReassignRi(params: RiMassReassignRequestDTO) {
        return this.angularDataService.massReassignRi(params).pipe(map(result => result.body));
    }

    getAssignGridColumns(lang: Map<string, string>) {
        let columns: TipGridColumn[] = [ {
            "alignment":    'center',
            "dataField":    'receiverNum',
            "dataType":     'string',
            "allowEditing": false,
            "caption":      lang["RECEIVER_NUMBER"]
        },
        {
            "alignment":    'center',
            "dataField":    'whoResp',
            "dataType":     'string',
            "allowEditing": true,
            "caption":      lang["ASSIGNED_TO"]
        },
        {
            "alignment":    'center',
            "dataField":    'inspStatus',
            "dataType":     'string',
            "allowEditing": false,
            "caption":      lang["INSPECTION_STATUS"]
        } ];

        return columns;
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns: TipGridColumn[] = [ {
            "alignment": 'center',
            "dataField": 'receiverNum',
            "dataType":  'string',
            "caption":   lang["RECEIVER_NUMBER"]
        },
        {
            "alignment": 'center',
            "dataField": 'risn',
            "dataType":  'number',
            "caption":   lang["RISN"]
        },
        {
            "alignment": 'center',
            "dataField": 'inspOrigin',
            "dataType":  'string',
            "caption":   lang["INSPECTION_ORIGIN"]
        },
        {
            "alignment": 'center',
            "dataField": 'inspStatus',
            "dataType":  'string',
            "caption":   lang["INSPECTION_STATUS"]
        },
        {
            "alignment": 'center',
            "dataField": 'inspPriority',
            "dataType":  'string',
            "caption":   lang["PRIORITY"]
        },
        {
            "alignment": 'center',
            "dataField": 'partIsOnHold',
            "dataType":  'string',
            "caption":   lang["PART_IS_ON_HOLD"]
        },
        {
            "alignment": 'center',
            "dataField": 'partNumber',
            "dataType":  'string',
            "caption":   lang["PART_NUMBER"]
        },
        {
            "alignment": 'center',
            "dataField": 'partDesc',
            "dataType":  'string',
            "caption":   lang["PART_DESCRIPTION"]
        },
        {
            "alignment": 'center',
            "dataField": 'lotQty',
            "dataType":  'number',
            "caption":   lang["LOT_QUANTITY"]
        },
        {
            "alignment": 'center',
            "dataField": 'partCriticalityCode',
            "dataType":  'string',
            "caption":   lang["PART_CRITICALITY_CODE"]
        },
        {
            "alignment": 'center',
            "dataField": 'partFamily',
            "dataType":  'string',
            "caption":   lang["PART_FAMILY"]
        },
        {
            "alignment": 'center',
            "dataField": 'supplier',
            "dataType":  'string',
            "caption":   lang["SUPPLIER"]
        },
        {
            "alignment": 'center',
            "dataField": 'vname',
            "dataType":  'string',
            "caption":   lang["SUPPLIER_NAME"]
        },
        {
            "alignment": 'center',
            "dataField": 'siteCode',
            "dataType":  'string',
            "caption":   lang["SITE_CODE"]
        },
        {
            "alignment": 'center',
            "dataField": 'supplierPartNumber',
            "dataType":  'string',
            "caption":   lang["SUPPLIER_PART_NUMBER"]
        },
        {
            "alignment": 'center',
            "dataField": 'manufacturer',
            "dataType":  'string',
            "caption":   lang["MANUFACTURER"]
        },
        {
            "alignment": 'center',
            "dataField": 'mfgPartNumber',
            "dataType":  'string',
            "caption":   lang["MANUFACTURER_PART_NUMBER"]
        },
        {
            "alignment": 'center',
            "dataField": 'mfgCageCode',
            "dataType":  'string',
            "caption":   lang["MANUFACTURER_CAGE_CODE"]
        },
        {
            "alignment": 'center',
            "dataField": 'dueDate',
            "dataType":  'date',
            "caption":   lang["DATE_MRP_NEEDED"]
        },
        {
            "alignment": 'center',
            "dataField": 'unitOfMeasure',
            "dataType":  'string',
            "caption":   lang["UNIT_OF_MEASURE"]
        },
        {
            "alignment": 'center',
            "dataField": 'poNumber',
            "dataType":  'string',
            "caption":   lang["PO_NUMBER"]
        },
        {
            "alignment": 'center',
            "dataField": 'releaseNum',
            "dataType":  'number',
            "caption":   lang["RELEASE_NUMBER"]
        },
        {
            "alignment": 'center',
            "dataField": 'lineNumber',
            "dataType":  'number',
            "caption":   lang["PO_LINE_NUMBER"]
        },
        {
            "alignment": 'center',
            "dataField": 'purchPrice',
            "dataType":  'number',
            "caption":   lang["PO_UNIT_COST"]
        },
        {
            "alignment": 'center',
            "dataField": 'receiptLine',
            "dataType":  'number',
            "caption":   lang["RECEIPT_LINE"]
        },
        {
            "alignment": 'center',
            "dataField": 'inspBy',
            "dataType":  'string',
            "caption":   lang["INSPECTED_BY"]
        },
        {
            "alignment": 'center',
            "dataField": 'inspByName',
            "dataType":  'string',
            "caption":   lang["INSPECTED_BY_NAME"]
        },
        {
            "alignment": 'center',
            "dataField": 'dateInsp',
            "dataType":  'datetime',
            "caption":   lang["DATE_INSPECTION_STARTED"]
        },
        {
            "alignment": 'center',
            "dataField": 'qtyAccepted',
            "dataType":  'number',
            "caption":   lang["QUANTITY_ACCEPTED"]
        },
        {
            "alignment": 'center',
            "dataField": 'qtyRejected',
            "dataType":  'number',
            "caption":   lang["QUANTITY_RTV"]
        },
        {
            "alignment": 'center',
            "dataField": 'qtyMrb',
            "dataType":  'number',
            "caption":   lang["QUANTITY_NCR"]
        },
        {
            "alignment": 'center',
            "dataField": 'qtyScrap',
            "dataType":  'number',
            "caption":   lang["QUANTITY_SCRAPPED"]
        },
        {
            "alignment": 'center',
            "dataField": 'qtyDestroyed',
            "dataType":  'number',
            "caption":   lang["QUANTITY_DESTROYED_IN_TEST"]
        },
        {
            "alignment": 'center',
            "dataField": 'factoryCode',
            "dataType":  'string',
            "caption":   lang["FACTORY_CODE"]
        },
        {
            "alignment": 'center',
            "dataField": 'country',
            "dataType":  'string',
            "caption":   lang["COUNTRY_OF_ORIGIN"]
        },
        {
            "alignment": 'center',
            "dataField": 'countryOfMelt',
            "dataType":  'string',
            "caption":   lang["COUNTRY_OF_MELT"]
        },
        {
            "alignment": 'center',
            "dataField": 'workOrder',
            "dataType":  'string',
            "caption":   lang["WORK_ORDER"]
        },
        {
            "alignment": 'center',
            "dataField": 'stepOrder',
            "dataType":  'number',
            "caption":   lang["OPERATION_STEP_ORDER"]
        },
        {
            "alignment": 'center',
            "dataField": 'stepOrderDesc',
            "dataType":  'string',
            "caption":   lang["OPERATION_STEP_ORDER_DESCRIPTION"]
        },
        {
            "alignment": 'center',
            "dataField": 'location',
            "dataType":  'string',
            "caption":   lang["LOCATION_CODE"]
        },
        {
            "alignment": 'center',
            "dataField": 'partBuyer',
            "dataType":  'string',
            "caption":   lang["BUYER"]
        },
        {
            "alignment": 'center',
            "dataField": 'warehouse',
            "dataType":  'string',
            "caption":   lang["WAREHOUSE"]
        },
        {
            "alignment": 'center',
            "dataField": 'dateCompleted',
            "dataType":  'datetime',
            "caption":   lang["DATE_COMPLETED"]
        },
        {
            "alignment": 'center',
            "dataField": 'wdsProject',
            "dataType":  'string',
            "caption":   lang["PROJECT"]
        },
        {
            "alignment": 'center',
            "dataField": 'wdsProjectDesc',
            "dataType":  'string',
            "caption":   lang["PROJECT_DESC"]
        },
        {
            "alignment": 'center',
            "dataField": 'contract',
            "dataType":  'string',
            "caption":   lang["CONTRACT"]
        },
        {
            "alignment": 'center',
            "dataField": 'partRevision',
            "dataType":  'string',
            "caption":   lang["PART_REVISION"]
        },
        {
            "alignment": 'center',
            "dataField": 'qtyOpen',
            "dataType":  'number',
            "caption":   lang["QUANTITY_OPEN"]
        },
        {
            "alignment": 'center',
            "dataField": 'inspRequired',
            "dataType":  'string',
            "caption":   lang["INSPECTION_REQUIRED"]
        },
        {
            "alignment": 'center',
            "dataField": 'dateRec',
            "dataType":  'date',
            "caption":   lang["DATE_RECEIVED"]
        },
        {
            "alignment": 'center',
            "dataField": 'timeSpent',
            "dataType":  'number',
            "caption":   lang["TIME_SPENT"]
        },
        {
            "alignment": 'center',
            "dataField": 'commRefNum',
            "dataType":  'string',
            "caption":   lang["COMMODITY_CODE"]
        },
        {
            "alignment": 'center',
            "dataField": 'partGroup',
            "dataType":  'string',
            "caption":   lang["PART_GROUP"]
        },
        {
            "alignment": 'center',
            "dataField": 'currentOperation',
            "dataType":  'string',
            "caption":   lang["CURRENT_OPERATION"]
        },
        {
            "alignment": 'center',
            "dataField": 'currentOperDesc',
            "dataType":  'string',
            "caption":   lang["CURRENT_OPERATION_DESCRIPTION"]
        },
        {
            "alignment": 'center',
            "dataField": 'hostOrderNumber',
            "dataType":  'string',
            "caption":   lang["HOST_ORDER_NUMBER"]
        },
        {
            "alignment": 'center',
            "dataField": 'isSerialized',
            "dataType":  'string',
            "caption":   lang["SERIALIZED_RECEIPT"]
        },
        {
            "alignment": 'center',
            "dataField": 'srcDateInserted',
            "dataType":  'date',
            "caption":   lang["DATE_SOURCE_INSERTED"]
        },
        {
            "alignment": 'center',
            "dataField": 'iitype',
            "dataType":  'string',
            "caption":   lang["INSPECTION_TYPE"]
        },
        {
            "alignment": 'center',
            "dataField": 'startedBy',
            "dataType":  'string',
            "caption":   lang["STARTED_BY"]
        },
        {
            "alignment": 'center',
            "dataField": 'whoModified',
            "dataType":  'string',
            "caption":   lang["REVISED_BY"]
        },
        {
            "alignment": 'center',
            "dataField": 'autoReceiver',
            "dataType":  'string',
            "caption":   lang["AUTOMATED_RECEIVER"]
        },
        {
            "alignment": 'center',
            "dataField": 'programCode',
            "dataType":  'string',
            "caption":   lang["PROGRAM_CODE"]
        },
        {
            "alignment": 'center',
            "dataField": 'reinspect',
            "dataType":  'string',
            "caption":   lang["REINSPECTION"]
        },
        {
            "alignment": 'center',
            "dataField": 'hasInspectorAttach',
            "dataType":  'string',
            "caption":   lang["HAS_INSPECTORS_REMARK_ATTACHMENT"]
        },
        {
            "alignment": 'center',
            "dataField": 'ardNumber',
            "dataType":  'string',
            "caption":   lang["ALTERNATE_REJECTION_DOCUMENT"]
        },
        {
            "alignment": 'center',
            "dataField": 'dateCreated',
            "dataType":  'date',
            "caption":   lang["DATE_CREATED"]
        },
        {
            "alignment": 'center',
            "dataField": 'contractHeader',
            "dataType":  'string',
            "caption":   lang["PO_CONTRACT_HEADER"]
        },
        {
            "alignment": 'center',
            "dataField": 'contractLineItem',
            "dataType":  'number',
            "caption":   lang["PO_CONTRACT_LINE_ITEM"]
        },
        {
            "alignment": 'center',
            "dataField": 'priorityRating',
            "dataType":  'string',
            "caption":   lang["PO_PRIORITY_RATING"]
        },
        {
            "alignment": 'center',
            "dataField": 'salesOrderNumber',
            "dataType":  'string',
            "caption":   lang["SALES_ORDER_NUMBER"]
        },
        {
            "alignment": 'center',
            "dataField": 'salesOrderLineNumber',
            "dataType":  'string',
            "caption":   lang["SALES_ORDER_LINE_NUMBER"]
        },
        {
            "alignment": 'center',
            "dataField": 'customerNumber',
            "dataType":  'string',
            "caption":   lang["CUSTOMER"]
        },
        {
            "alignment": 'center',
            "dataField": 'customerName',
            "dataType":  'string',
            "caption":   lang["CUSTOMER_NAME"]
        },
        {
            "alignment": 'center',
            "dataField": 'hostOrganization',
            "dataType":  'string',
            "caption":   lang["HOST_ORGANIZATION"]
        },
        {
            "alignment": 'center',
            "dataField": 'skippable',
            "dataType":  'string',
            "caption":   lang["SKIPPABLE"]
        },
        {
            "alignment": 'center',
            "dataField": 'lotsSkipped',
            "dataType":  'number',
            "caption":   lang["LOTS_SKIPPED"]
        },
        {
            "alignment": 'center',
            "dataField": 'skipFrequency',
            "dataType":  'number',
            "caption":   lang["SKIP_LOTS"]
        },
        {
            "alignment": 'center',
            "dataField": 'qualLotsCompl',
            "dataType":  'number',
            "caption":   lang["QUALIFYING_LOTS_COMPLETED"]
        },
        {
            "alignment": 'center',
            "dataField": 'qualLotsReq',
            "dataType":  'number',
            "caption":   lang["QUALIFYING_LOTS_REQUESTED"]
        },
        {
            "alignment": 'center',
            "dataField": 'srcsn',
            "dataType":  'number',
            "caption":   lang["SOURCE_INSPECTION"]
        },
        {
            "alignment": 'center',
            "dataField": 'whoResp',
            "dataType":  'string',
            "caption":   lang["ASSIGNED_TO"]
        },
        {
            "alignment": 'center',
            "dataField": 'dateSourceInspDue',
            "dataType":  'string',
            "caption":   lang["DATE_SOURCE_INSPECTION_DUE"]
        },
        {
            "alignment": 'center',
            "dataField": 'modelNumber',
            "dataType":  'string',
            "caption":   lang["END_USE_PART_MODEL_NUM"]
        },
        {
            "alignment": 'center',
            "dataField": 'approvedBy',
            "dataType":  'string',
            "caption":   lang["APPROVED_BY"]
        },
        {
            "alignment": 'center',
            "dataField": 'dateApproved',
            "dataType":  'string',
            "caption":   lang["DATE_APPROVED"]
        },
        {
            "alignment": 'center',
            "dataField": 'purchasingUom',
            "dataType":  'string',
            "caption":   lang["PURCHASING_UOM"]
        },
        {
            "alignment": 'center',
            "dataField": 'receiptNum',
            "dataType":  'string',
            "caption":   lang["RECEIPT_NUMBER"]
        }
        ];
        return columns;
    }

}
