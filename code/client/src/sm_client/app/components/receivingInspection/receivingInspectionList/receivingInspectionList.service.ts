// LINT_TAG A623C5F450C8FBA39339BA55113E1C9D5F169A85A40B41CA8D51CA35F6A69DB3
'use strict';
import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "../../tipBasicComponents/grid/grid.types";
import { RIIdentificationRequestDTO } from "src/sm_client/app/common/dataservice/dto/rIIdentificationRequestDTO.model";
import { ReprocessForAutomationReqDTO } from "src/sm_client/app/common/dataservice/dto/reprocessForAutomationReqDTO.model";
import { QueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/queryRequestDTO.model";
import { RiMassReassignRequestDTO } from "src/sm_client/app/common/dataservice/dto/riMassReassignRequestDTO.model";

@Injectable({
    providedIn: 'root',
  })
export class ReceivingInspectionListService {
    constructor(private angularDataService: AngularDataService) {
    }

    getRIIdent(params: RIIdentificationRequestDTO) {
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
        // allowSorting flag is turning off inexplicably after grid config update
        // or additional column re-building without being explicitly set to true
        let columns: TipGridColumn[] = [ {
            "alignment": 'center',
            "dataField": 'receiverNum',
            "dataType":  'string',
            "caption":   lang["RECEIVER_NUMBER"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'risn',
            "dataType":  'number',
            "caption":   lang["RISN"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'inspOrigin',
            "dataType":  'string',
            "caption":   lang["INSPECTION_ORIGIN"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'inspStatus',
            "dataType":  'string',
            "caption":   lang["INSPECTION_STATUS"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'inspPriority',
            "dataType":  'string',
            "caption":   lang["PRIORITY"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'partIsOnHold',
            "dataType":  'string',
            "caption":   lang["PART_IS_ON_HOLD"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'partNumber',
            "dataType":  'string',
            "caption":   lang["PART_NUMBER"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'partDesc',
            "dataType":  'string',
            "caption":   lang["PART_DESCRIPTION"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'lotQty',
            "dataType":  'number',
            "caption":   lang["LOT_QUANTITY"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'partCriticalityCode',
            "dataType":  'string',
            "caption":   lang["PART_CRITICALITY_CODE"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'partFamily',
            "dataType":  'string',
            "caption":   lang["PART_FAMILY"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'supplier',
            "dataType":  'string',
            "caption":   lang["SUPPLIER"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'vname',
            "dataType":  'string',
            "caption":   lang["SUPPLIER_NAME"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'siteCode',
            "dataType":  'string',
            "caption":   lang["SITE_CODE"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'supplierPartNumber',
            "dataType":  'string',
            "caption":   lang["SUPPLIER_PART_NUMBER"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'manufacturer',
            "dataType":  'string',
            "caption":   lang["MANUFACTURER"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'mfgPartNumber',
            "dataType":  'string',
            "caption":   lang["MANUFACTURER_PART_NUMBER"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'mfgCageCode',
            "dataType":  'string',
            "caption":   lang["MANUFACTURER_CAGE_CODE"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'dueDate',
            "dataType":  'date',
            "caption":   lang["DATE_MRP_NEEDED"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'unitOfMeasure',
            "dataType":  'string',
            "caption":   lang["UNIT_OF_MEASURE"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'poNumber',
            "dataType":  'string',
            "caption":   lang["PO_NUMBER"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'releaseNum',
            "dataType":  'number',
            "caption":   lang["RELEASE_NUMBER"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'lineNumber',
            "dataType":  'number',
            "caption":   lang["PO_LINE_NUMBER"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'purchPrice',
            "dataType":  'number',
            "caption":   lang["PO_UNIT_COST"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'receiptLine',
            "dataType":  'number',
            "caption":   lang["RECEIPT_LINE"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'inspBy',
            "dataType":  'string',
            "caption":   lang["INSPECTED_BY"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'inspByName',
            "dataType":  'string',
            "caption":   lang["INSPECTED_BY_NAME"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'dateInsp',
            "dataType":  'datetime',
            "caption":   lang["DATE_INSPECTION_STARTED"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'qtyAccepted',
            "dataType":  'number',
            "caption":   lang["QUANTITY_ACCEPTED"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'qtyRejected',
            "dataType":  'number',
            "caption":   lang["QUANTITY_RTV"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'qtyMrb',
            "dataType":  'number',
            "caption":   lang["QUANTITY_NCR"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'qtyScrap',
            "dataType":  'number',
            "caption":   lang["QUANTITY_SCRAPPED"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'qtyDestroyed',
            "dataType":  'number',
            "caption":   lang["QUANTITY_DESTROYED_IN_TEST"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'factoryCode',
            "dataType":  'string',
            "caption":   lang["FACTORY_CODE"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'country',
            "dataType":  'string',
            "caption":   lang["COUNTRY_OF_ORIGIN"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'countryOfMelt',
            "dataType":  'string',
            "caption":   lang["COUNTRY_OF_MELT"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'workOrder',
            "dataType":  'string',
            "caption":   lang["WORK_ORDER"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'stepOrder',
            "dataType":  'number',
            "caption":   lang["OPERATION_STEP_ORDER"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'stepOrderDesc',
            "dataType":  'string',
            "caption":   lang["OPERATION_STEP_ORDER_DESCRIPTION"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'location',
            "dataType":  'string',
            "caption":   lang["LOCATION_CODE"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'partBuyer',
            "dataType":  'string',
            "caption":   lang["BUYER"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'warehouse',
            "dataType":  'string',
            "caption":   lang["WAREHOUSE"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'dateCompleted',
            "dataType":  'datetime',
            "caption":   lang["DATE_COMPLETED"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'wdsProject',
            "dataType":  'string',
            "caption":   lang["PROJECT"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'wdsProjectDesc',
            "dataType":  'string',
            "caption":   lang["PROJECT_DESC"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'contract',
            "dataType":  'string',
            "caption":   lang["CONTRACT"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'partRevision',
            "dataType":  'string',
            "caption":   lang["PART_REVISION"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'qtyOpen',
            "dataType":  'number',
            "caption":   lang["QUANTITY_OPEN"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'inspRequired',
            "dataType":  'string',
            "caption":   lang["INSPECTION_REQUIRED"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'dateRec',
            "dataType":  'date',
            "caption":   lang["DATE_RECEIVED"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'timeSpent',
            "dataType":  'number',
            "caption":   lang["TIME_SPENT"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'commRefNum',
            "dataType":  'string',
            "caption":   lang["COMMODITY_CODE"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'partGroup',
            "dataType":  'string',
            "caption":   lang["PART_GROUP"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'currentOperation',
            "dataType":  'string',
            "caption":   lang["CURRENT_OPERATION"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'currentOperDesc',
            "dataType":  'string',
            "caption":   lang["CURRENT_OPERATION_DESCRIPTION"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'hostOrderNumber',
            "dataType":  'string',
            "caption":   lang["HOST_ORDER_NUMBER"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'isSerialized',
            "dataType":  'string',
            "caption":   lang["SERIALIZED_RECEIPT"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'srcDateInserted',
            "dataType":  'date',
            "caption":   lang["DATE_SOURCE_INSERTED"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'iitype',
            "dataType":  'string',
            "caption":   lang["INSPECTION_TYPE"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'startedBy',
            "dataType":  'string',
            "caption":   lang["STARTED_BY"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'whoModified',
            "dataType":  'string',
            "caption":   lang["REVISED_BY"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'autoReceiver',
            "dataType":  'string',
            "caption":   lang["AUTOMATED_RECEIVER"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'programCode',
            "dataType":  'string',
            "caption":   lang["PROGRAM_CODE"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'reinspect',
            "dataType":  'string',
            "caption":   lang["REINSPECTION"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'hasInspectorAttach',
            "dataType":  'string',
            "caption":   lang["HAS_INSPECTORS_REMARK_ATTACHMENT"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'ardNumber',
            "dataType":  'string',
            "caption":   lang["ALTERNATE_REJECTION_DOCUMENT"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'dateCreated',
            "dataType":  'date',
            "caption":   lang["DATE_CREATED"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'contractHeader',
            "dataType":  'string',
            "caption":   lang["PO_CONTRACT_HEADER"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'contractLineItem',
            "dataType":  'number',
            "caption":   lang["PO_CONTRACT_LINE_ITEM"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'priorityRating',
            "dataType":  'string',
            "caption":   lang["PO_PRIORITY_RATING"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'salesOrderNumber',
            "dataType":  'string',
            "caption":   lang["SALES_ORDER_NUMBER"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'salesOrderLineNumber',
            "dataType":  'string',
            "caption":   lang["SALES_ORDER_LINE_NUMBER"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'customerNumber',
            "dataType":  'string',
            "caption":   lang["CUSTOMER"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'hostOrganization',
            "dataType":  'string',
            "caption":   lang["HOST_ORGANIZATION"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'skippable',
            "dataType":  'string',
            "caption":   lang["SKIPPABLE"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'lotsSkipped',
            "dataType":  'number',
            "caption":   lang["LOTS_SKIPPED"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'skipFrequency',
            "dataType":  'number',
            "caption":   lang["SKIP_LOTS"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'qualLotsCompl',
            "dataType":  'number',
            "caption":   lang["QUALIFYING_LOTS_COMPLETED"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'qualLotsReq',
            "dataType":  'number',
            "caption":   lang["QUALIFYING_LOTS_REQUESTED"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'srcsn',
            "dataType":  'number',
            "caption":   lang["SOURCE_INSPECTION"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'whoResp',
            "dataType":  'string',
            "caption":   lang["ASSIGNED_TO"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'dateSourceInspDue',
            "dataType":  'string',
            "caption":   lang["DATE_SOURCE_INSPECTION_DUE"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'modelNumber',
            "dataType":  'string',
            "caption":   lang["END_USE_PART_MODEL_NUM"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'approvedBy',
            "dataType":  'string',
            "caption":   lang["APPROVED_BY"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'dateApproved',
            "dataType":  'string',
            "caption":   lang["DATE_APPROVED"],
            "allowSorting": true
        },
        {
            "alignment": 'center',
            "dataField": 'purchasingUom',
            "dataType":  'string',
            "caption":   lang["PURCHASING_UOM"],
            "allowSorting": true
        }
        ];
        return columns;
    }

}
