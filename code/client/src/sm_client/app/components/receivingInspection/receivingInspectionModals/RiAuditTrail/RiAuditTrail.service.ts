// LINT_TAG F7E4E57B0CF984A51F9F208D60A4D0AC30EE0736C0D75094C62B73BB1E188C69
'use strict';

import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "../../../tipBasicComponents/grid/grid.types";
import { ExtendedRiSetup } from "../../../riAdministration/riParameters/riParameters.domain";
import { dateToFrmtDateDetailed } from "src/sm_client/app/utils/dateUtils";
@Injectable({
    providedIn: 'root',
})
export class RiAuditTrailService {
    constructor(public angularDataService: AngularDataService) {}

    getRiRecordAuditList(params) {
       return this.angularDataService.getRiRecordAuditList(params).pipe(map(response => response.body));
    }

    getRiTransactHistList(params) {
        return this.angularDataService.getRiTransactHistList(params).pipe(map(response => response.body));
    }

    getMemoText ( request ) {
        return this.angularDataService.getMemo( request ).pipe(
            map(response => response.body)
        );
    }

    getRiIdentAuditTrailListGridColumns(lang: Map<string, string> ) {
        let columns: Array<TipGridColumn> = [ {
            "alignment": 'center',
            "dataField": 'receiverNum',
            "caption":   lang['RECEIVER_NUMBER']
        },
        {
				"id":	'RiAuditTrailGrid1',
            "alignment": 'center',
            "dataField": 'risn',
            "caption":   lang['RISN']
        },
        {
				"id":	'RiAuditTrailGrid2',
            "alignment": 'center',
            "dataField": 'inspOrigin',
            "caption":   lang['INSPECTION_ORIGIN']
        },
        {
				"id":	'RiAuditTrailGrid3',
            "alignment": 'center',
            "dataField": 'inspStatus',
            "caption":   lang['INSPECTION_STATUS']
        },
        {
				"id":	'RiAuditTrailGrid4',
            "alignment": 'center',
            "dataField": 'inspPriority',
            "caption":   lang['PRIORITY']
        },
        {
				"id":	'RiAuditTrailGrid5',
            "alignment": 'center',
            "dataField": 'partNumber',
            "caption":   lang['PART_NUMBER']
        },
        {
				"id":	'RiAuditTrailGrid6',
            "alignment": 'center',
            "dataField": 'lotQty',
            "caption":   lang['LOT_QUANTITY']
        },
        {
				"id":	'RiAuditTrailGrid7',
            "alignment": 'center',
            "dataField": 'partCriticalityCode',
            "caption":   lang['PART_CRITICALITY_CODE']
        },
        {
				"id":	'RiAuditTrailGrid8',
            "alignment": 'center',
            "dataField": 'partFamily',
            "caption":   lang['PART_FAMILY']
        },
        {
				"id":	'RiAuditTrailGrid9',
            "alignment": 'center',
            "dataField": 'supplier',
            "caption":   lang['SUPPLIER']
        },
        {
				"id":	'RiAuditTrailGrid10',
            "alignment": 'center',
            "dataField": 'siteCode',
            "caption":   lang['SITE_CODE']
        },
        {
				"id":	'RiAuditTrailGrid11',
            "alignment": 'center',
            "dataField": 'supplierPartNumber',
            "caption":   lang['SUPPLIER_PART_NUMBER']
        },
        {
				"id":	'RiAuditTrailGrid12',
            "alignment": 'center',
            "dataField": 'manufacturer',
            "caption":   lang['MANUFACTURER']
        },
        {
				"id":	'RiAuditTrailGrid13',
            "alignment": 'center',
            "dataField": 'mfgPartNumber',
            "caption":   lang['MANUFACTURER_PART_NUMBER']
        },
        {
				"id":	'RiAuditTrailGrid14',
            "alignment": 'center',
            "dataField": 'mfgCageCode',
            "caption":   lang['MANUFACTURER_CAGE_CODE']
        },
        {
				"id":	'RiAuditTrailGrid15',
            "alignment": 'center',
            "dataField": 'dueDate',
            "dataType":  'date',
            "caption":   lang['DATE_MRP_NEEDED']
        },
        {
				"id":	'RiAuditTrailGrid16',
            "alignment": 'center',
            "dataField": 'unitOfMeasure',
            "caption":   lang['UNIT_OF_MEASURE']
        },
        {
				"id":	'RiAuditTrailGrid17',
            "alignment": 'center',
            "dataField": 'poNumber',
            "caption":   lang['PO_NUMBER']
        },
        {
				"id":	'RiAuditTrailGrid18',
            "alignment": 'center',
            "dataField": 'releaseNum',
            "caption":   lang['RELEASE_NUMBER']
        },
        {
				"id":	'RiAuditTrailGrid19',
            "alignment": 'center',
            "dataField": 'lineNumber',
            "caption":   lang['PO_LINE_NUMBER']
        },
        {
				"id":	'RiAuditTrailGrid20',
            "alignment": 'center',
            "dataField": 'purchPrice',
            "caption":   lang['PO_UNIT_COST']
        },
        {
				"id":	'RiAuditTrailGrid21',
            "alignment": 'center',
            "dataField": 'receiptLine',
            "caption":   lang['RECEIPT_LINE']
        },
        {
				"id":	'RiAuditTrailGrid22',
            "alignment": 'center',
            "dataField": 'inspBy',
            "caption":   lang['INSPECTED_BY']
        },
        {
				"id":	'RiAuditTrailGrid23',
            "alignment": 'center',
            "dataField": 'dateInsp',
            "dataType":  'datetime',
            "caption":   lang['DATE_INSPECTION_STARTED']
        },
        {
				"id":	'RiAuditTrailGrid24',
            "alignment": 'center',
            "dataField": 'qtyAccepted',
            "caption":   lang['QUANTITY_ACCEPTED']
        },
        {
				"id":	'RiAuditTrailGrid25',
            "alignment": 'center',
            "dataField": 'qtyRejected',
            "caption":   lang['QUANTITY_RTV']
        },
        {
				"id":	'RiAuditTrailGrid26',
            "alignment": 'center',
            "dataField": 'qtyMrb',
            "caption":   lang['QUANTITY_NCR']
        },
        {
				"id":	'RiAuditTrailGrid27',
            "alignment": 'center',
            "dataField": 'qtyScrap',
            "caption":   lang['QUANTITY_SCRAPPED']
        },
        {
				"id":	'RiAuditTrailGrid28',
            "alignment": 'center',
            "dataField": 'qtyDestroyed',
            "caption":   lang['QUANTITY_DESTROYED_IN_TEST']
        },
        {
				"id":	'RiAuditTrailGrid29',
            "alignment": 'center',
            "dataField": 'factoryCode',
            "caption":   lang['FACTORY_CODE']
        },
        {
				"id":	'RiAuditTrailGrid30',
            "alignment": 'center',
            "dataField": 'country',
            "caption":   lang['COUNTRY_OF_ORIGIN']
        },
        {
				"id":	'RiAuditTrailGrid31',
            "alignment": 'center',
            "dataField": 'countryOfMelt',
            "caption":   lang['COUNTRY_OF_MELT']
        },
        {
				"id":	'RiAuditTrailGrid32',
            "alignment": 'center',
            "dataField": 'workOrder',
            "caption":   lang['WORK_ORDER']
        },
        {
				"id":	'RiAuditTrailGrid33',
            "alignment": 'center',
            "dataField": 'stepOrder',
            "caption":   lang['OPERATION_STEP_ORDER']
        },
        {
				"id":	'RiAuditTrailGrid34',
            "alignment": 'center',
            "dataField": 'stepOrderDesc',
            "caption":   lang['OPERATION_STEP_ORDER_DESCRIPTION']
        },
        {
				"id":	'RiAuditTrailGrid35',
            "alignment": 'center',
            "dataField": 'location',
            "caption":   lang['LOCATION_CODE']
        },
        {
				"id":	'RiAuditTrailGrid36',
            "alignment": 'center',
            "dataField": 'partBuyer',
            "caption":   lang['BUYER']
        },
        {
				"id":	'RiAuditTrailGrid37',
            "alignment": 'center',
            "dataField": 'warehouse',
            "caption":   lang['WAREHOUSE']
        },
        {
				"id":	'RiAuditTrailGrid38',
            "alignment": 'center',
            "dataField": 'dateCompleted',
            "dataType":  'datetime',
            "caption":   lang['DATE_COMPLETED']
        },
        {
				"id":	'RiAuditTrailGrid39',
            "alignment": 'center',
            "dataField": 'wdsProject',
            "caption":   lang['PROJECT']
        },
        {
				"id":	'RiAuditTrailGrid40',
            "alignment": 'center',
            "dataField": 'contract',
            "caption":   lang['CONTRACT']
        },
        {
				"id":	'RiAuditTrailGrid41',
            "alignment": 'center',
            "dataField": 'partRevision',
            "caption":   lang['PART_REVISION']
        },
        {
				"id":	'RiAuditTrailGrid42',
            "alignment": 'center',
            "dataField": 'qtyOpen',
            "caption":   lang['QUANTITY_OPEN']
        },
        {
				"id":	'RiAuditTrailGrid43',
            "alignment": 'center',
            "dataField": 'inspRequired',
            "caption":   lang['INSPECTION_REQUIRED']
        },
        {
				"id":	'RiAuditTrailGrid44',
            "alignment": 'center',
            "dataField": 'dateRec',
            "dataType":  'date',
            "caption":   lang['DATE_RECEIVED']
        },
        {
				"id":	'RiAuditTrailGrid45',
            "alignment": 'center',
            "dataField": 'timeSpent',
            "caption":   lang['TIME_SPENT']
        },
        {
				"id":	'RiAuditTrailGrid46',
            "alignment": 'center',
            "dataField": 'commRefNum',
            "caption":   lang['COMMODITY_CODE']
        },
        {
				"id":	'RiAuditTrailGrid47',
            "alignment": 'center',
            "dataField": 'partGroup',
            "caption":   lang['PART_GROUP']
        },
        {
				"id":	'RiAuditTrailGrid48',
            "alignment": 'center',
            "dataField": 'currentOperation',
            "caption":   lang['CURRENT_OPERATION']
        },
        {
				"id":	'RiAuditTrailGrid49',
            "alignment": 'center',
            "dataField": 'currentOperDesc',
            "caption":   lang['CURRENT_OPERATION_DESCRIPTION']
        },
        {
				"id":	'RiAuditTrailGrid50',
            "alignment": 'center',
            "dataField": 'hostOrderNumber',
            "caption":   lang['HOST_ORDER_NUMBER']
        },
        {
				"id":	'RiAuditTrailGrid51',
            "alignment": 'center',
            "dataField": 'isSerialized',
            "caption":   lang['SERIALIZED_RECEIPT']
        },
        {
				"id":	'RiAuditTrailGrid52',
            "alignment": 'center',
            "dataField": 'srcDateInserted',
            "dataType":  'date',
            "caption":   lang['DATE_SOURCE_INSERTED']
        },
        {
				"id":	'RiAuditTrailGrid53',
            "alignment": 'center',
            "dataField": 'iitype',
            "caption":   lang['INSPECTION_TYPE']
        },
        {
				"id":	'RiAuditTrailGrid54',
            "alignment": 'center',
            "dataField": 'startedBy',
            "caption":   lang['STARTED_BY']
        },
        {
				"id":	'RiAuditTrailGrid55',
            "alignment": 'center',
            "dataField": 'whoModified',
            "caption":   lang['REVISED_BY']
        },
        {
				"id":	'RiAuditTrailGrid56',
            "alignment": 'center',
            "dataField": 'dateModified',
            "dataType":  'datetime',
            "caption":   lang['DATE_REVISED']
        },
        {
				"id":	'RiAuditTrailGrid57',
            "alignment": 'center',
            "dataField": 'autoReceiver',
            "caption":   lang['AUTOMATED_RECEIVER']
        },
        {
				"id":	'RiAuditTrailGrid58',
            "alignment": 'center',
            "dataField": 'programCode',
            "caption":   lang['PROGRAM_CODE']
        },
        {
				"id":	'RiAuditTrailGrid59',
            "alignment": 'center',
            "dataField": 'reinspect',
            "caption":   lang['REINSPECTION']
        },
        {
				"id":	'RiAuditTrailGrid60',
            "alignment": 'center',
            "dataField": 'hasInspectorAttach',
            "caption":   lang['HAS_INSPECTORS_REMARK_ATTACHMENT']
        },
        {
				"id":	'RiAuditTrailGrid61',
            "alignment": 'center',
            "dataField": 'ardNumber',
            "caption":   lang['ALTERNATE_REJECTION_DOCUMENT']
        },
        {
				"id":	'RiAuditTrailGrid62',
            "alignment": 'center',
            "dataField": 'dateCreated',
            "dataType":  'date',
            "caption":   lang['DATE_CREATED']
        },
        {
				"id":	'RiAuditTrailGrid63',
            "alignment": 'center',
            "dataField": 'salesOrderNumber',
            "caption":   lang['SALES_ORDER_NUMBER']
        },
        {
				"id":	'RiAuditTrailGrid64',
            "alignment": 'center',
            "dataField": 'salesOrderLineNumber',
            "caption":   lang['SALES_ORDER_LINE_NUMBER']
        },
        {
				"id":	'RiAuditTrailGrid65',
            "alignment": 'center',
            "dataField": 'customerNumber',
            "caption":   lang['CUSTOMER']
        },
        {
				"id":	'RiAuditTrailGrid66',
            "alignment": 'center',
            "dataField": 'hostOrganization',
            "caption":   lang['HOST_ORGANIZATION']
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

    getRiTransactAuditTrailListGridColumns(lang: Map<string, string>, riSetup?: ExtendedRiSetup ) {
        let columns: Array<TipGridColumn> = [ {
            "alignment": 'center',
            "dataField": 'unknown',
            "caption":   lang['CONFIGURATION_CREATED']
        },
        {
				"id":	'RiAuditTrailGrid67',
            "alignment": 'center',
            "dataField": 'beginningSn',
            "caption":   lang['SERIAL_NUMBER']
        },
        {
				"id":	'RiAuditTrailGrid68',
            "name":      'qtySn',
            "alignment": 'center',
            "dataField": 'qtySn',
            "caption":   lang['QUANTITY']
        }, {
            "alignment": 'center',
            "dataField": 'lotCode',
            "caption":   lang['LOT_CODE']
        },
        {
				"id":	'RiAuditTrailGrid69',
            "alignment": 'center',
            "dataField": 'dateCode',
            "caption":   lang['DATE_CODE']
        },
        {
				"id":	'RiAuditTrailGrid70',
            "alignment": 'center',
            "dataField": 'heatCode',
            "caption":   lang['HEAT_CODE']
        },
        {
				"id":	'RiAuditTrailGrid71',
            "alignment": 'center',
            "dataField": 'traceCode',
            "caption":   lang['TRACE_CODE']
        },
        {
				"id":	'RiAuditTrailGrid72',
            "alignment":          'center',
            "dataField":          'shelfLifeExpire',
            "caption":            lang['SHELF_LIFE_EXPIRATION'],
            "calculateCellValue": (data) => {
                let cellValue = (data) ? dateToFrmtDateDetailed(data.shelfLifeExpire) : '';
                return cellValue;
            },
        },
        {
            "alignment": 'center',
            "dataField": 'manufacturer',
            "caption":   lang['MANUFACTURER']
        },
        {
            "alignment": 'center',
            "dataField": 'manufacturerDesc',
            "caption":   lang['MANUFACTURER_DESCRIPTION']
        },
        {
            "alignment": 'center',
            "dataField": 'systemLot',
            "caption":   lang['SYSTEM_LOT']
        },
        {
            "alignment": 'center',
            "dataField": 'action',
            "caption":   lang['DISPOSITION_CODE']
        },
        {
            "alignment": 'center',
            "dataField": 'supplierSn',
            "caption":   lang['SUPPLIER_SERIAL_NUMBER']
        },
        {
            "alignment": 'center',
            "dataField": 'riNcsn',
            "caption":   lang['NC_NUMBER']
        },
        {
            "alignment": 'center',
            "dataField": 'unknown',
            "caption":   lang['STATUS']
        },
        {
            "alignment": 'center',
            "dataField": 'hostOrderNumber',
            "caption":   lang['HOST_ORDER_NUMBER']
        },
        {
            "alignment": 'center',
            "dataField": 'whoResp',
            "caption":   lang['REVISED_BY']
        },
        {
            "alignment": 'center',
            "dataField": 'dateTransact',
            "dataType":  'datetime',
            "caption":   lang['DATE_TRANSACTED']
        },
        {
            "alignment": 'center',
            "dataField": 'storedUid',
            "caption":   lang['STORED_UID']
        },
        {
            "alignment": 'center',
            "dataField": 'concatenatedUid',
            "caption":   lang['CONCATENATED_UID']
        },
        {
            "alignment": 'center',
            "dataField": 'uidConfirmed',
            "caption":   lang['UID_CONFIRMED']
        },
        {
            "alignment": 'center',
            "dataField": 'inventoryItemNumber',
            "caption":   lang['INVENTORY_ITEM_NUMBER']
        },
        ];

        

        if (riSetup) {
          columns = columns.concat([
            {
              "id": "custom1",
              "alignment":    "center",
              "dataField":    "custom1",
              "caption":      riSetup.custom1Label || lang['CUSTOM1_LABEL']
            },
            {
              "id": "custom2",
              "alignment":    "center",
              "dataField":    "custom2",
              "caption":      riSetup.custom2Label || lang['CUSTOM2_LABEL']
            },
            {
              "id": "custom3",
              "alignment":    "center",
              "dataField":    "custom3",
              "caption":      riSetup.custom3Label || lang['CUSTOM3_LABEL']
            } 
          ]);
        }
        return columns;
    }

    getRiCriteriaAuditTrailListGridColumns(lang: Map<string, string> ) {
        let columns: Array<TipGridColumn> = [
        {
            "alignment": 'center',
            "dataField": 'passQty',
            "caption":   lang['PASS_QTY']
        },
        {
            "alignment": 'center',
            "dataField": 'failQty',
            "caption":   lang['FAIL_QTY']
        },
        {
            "alignment": 'center',
            "dataField": 'operationStatus',
            "caption":   lang['OPERATION_STATUS']
        },
        {
            "alignment": 'center',
            "dataField": 'defectCode',
            "caption":   lang['DEFECT_CODE']
        },
        {
            "alignment": 'center',
            "dataField": 'isTextRevised',
            "caption":   lang['IS_TEXT_REVISED']
        },
        {
            "alignment": 'center',
            "dataField": 'resultMtsn',
            "caption":   lang['RESULT_MTSN']
        },
        {
            "alignment": 'center',
            "dataField": 'revision',
            "caption":   lang['REVISION']
        },
        {
            "alignment": 'center',
            "dataField": 'loginId',
            "caption":   lang['LOGIN_ID']
        },
        {
            "alignment": 'center',
            "dataField": 'revisionDate',
            "dataType":  'datetime',
            "caption":   lang['REVISION_DATE']
        },
        {
            "alignment": 'center',
            "dataField": 'originatingBusinessUnit',
            "caption":   lang['ORIGINATING_BUSINESS_UNIT']
        },
        {
            "alignment": 'center',
            "dataField": 'resultAttachmentGrp',
            "caption":   lang['RESULT_ATTACHMENT_GRP']
        },
        {
            "alignment": 'center',
            "dataField": 'instAttachmentGrp',
            "caption":   lang['INST_ATTACHMENT_GRP']
        },
        {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang['BUSINESS_UNIT']
        }
        ];
        return columns;
    }
}


