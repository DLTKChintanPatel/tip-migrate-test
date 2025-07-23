// LINT_TAG 24EB9D4D7527AE6DD8BD2DC1E1933C85985307AF6951B7A5E41BE53562D0A1B0
'use strict';
import { Injectable } from "@angular/core";
import {AngularDataService} from "../../../common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {TipGridColumn} from "../../tipBasicComponents/grid/grid.types";
@Injectable({
    providedIn: 'root',
})
export class RiMaintenanceListService {
    constructor ( public angularDataService: AngularDataService) {}

    getListGridColumns(lang: Map<string, string>) {
        let columns: Array<TipGridColumn>  = [ {
            "alignment": 'center',
            "dataField": 'receiverNum',
            "dataType":  'string',
            "caption":   lang["RECEIVER_NUMBER"]
        },
        {
				"id":	'riMaintenanceListGrid1',
            "alignment": 'center',
            "dataField": 'risn',
            "dataType":  'number',
            "caption":   lang["RISN"]
        },
        {
				"id":	'riMaintenanceListGrid2',
            "alignment": 'center',
            "dataField": 'inspOrigin',
            "dataType":  'string',
            "caption":   lang["INSPECTION_ORIGIN"]
        },
        {
				"id":	'riMaintenanceListGrid3',
            "alignment": 'center',
            "dataField": 'inspStatus',
            "dataType":  'string',
            "caption":   lang["INSPECTION_STATUS"]
        },
        {
				"id":	'riMaintenanceListGrid4',
            "alignment": 'center',
            "dataField": 'inspPriority',
            "dataType":  'string',
            "caption":   lang["PRIORITY"]
        },
        {
				"id":	'riMaintenanceListGrid5',
            "alignment": 'center',
            "dataField": 'partIsOnHold',
            "dataType":  'string',
            "caption":   lang["PART_IS_ON_HOLD"]
        },
        {
				"id":	'riMaintenanceListGrid6',
            "alignment": 'center',
            "dataField": 'partNumber',
            "dataType":  'string',
            "caption":   lang["PART_NUMBER"]
        },
        {
				"id":	'riMaintenanceListGrid7',
            "alignment": 'center',
            "dataField": 'partDesc',
            "dataType":  'string',
            "caption":   lang["PART_DESCRIPTION"]
        },
        {
				"id":	'riMaintenanceListGrid8',
            "alignment": 'center',
            "dataField": 'lotQty',
            "dataType":  'number',
            "caption":   lang["LOT_QUANTITY"]
        },
        {
				"id":	'riMaintenanceListGrid9',
            "alignment": 'center',
            "dataField": 'partCriticalityCode',
            "dataType":  'string',
            "caption":   lang["PART_CRITICALITY_CODE"]
        },
        {
				"id":	'riMaintenanceListGrid10',
            "alignment": 'center',
            "dataField": 'partFamily',
            "dataType":  'string',
            "caption":   lang["PART_FAMILY"]
        },
        {
				"id":	'riMaintenanceListGrid11',
            "alignment": 'center',
            "dataField": 'supplier',
            "dataType":  'string',
            "caption":   lang["SUPPLIER"]
        },
        {
				"id":	'riMaintenanceListGrid12',
            "alignment": 'center',
            "dataField": 'vname',
            "dataType":  'string',
            "caption":   lang["SUPPLIER_NAME"]
        },
        {
				"id":	'riMaintenanceListGrid13',
            "alignment": 'center',
            "dataField": 'siteCode',
            "dataType":  'string',
            "caption":   lang["SITE_CODE"]
        },
        {
				"id":	'riMaintenanceListGrid14',
            "alignment": 'center',
            "dataField": 'supplierPartNumber',
            "dataType":  'string',
            "caption":   lang["SUPPLIER_PART_NUMBER"]
        },
        {
				"id":	'riMaintenanceListGrid15',
            "alignment": 'center',
            "dataField": 'manufacturer',
            "dataType":  'string',
            "caption":   lang["MANUFACTURER"]
        },
        {
				"id":	'riMaintenanceListGrid16',
            "alignment": 'center',
            "dataField": 'mfgPartNumber',
            "dataType":  'string',
            "caption":   lang["MANUFACTURER_PART_NUMBER"]
        },
        {
				"id":	'riMaintenanceListGrid17',
            "alignment": 'center',
            "dataField": 'mfgCageCode',
            "dataType":  'string',
            "caption":   lang["MANUFACTURER_CAGE_CODE"]
        },
        {
				"id":	'riMaintenanceListGrid18',
            "alignment": 'center',
            "dataField": 'dueDate',
            "caption":   lang["DATE_MRP_NEEDED"],
            "dataType":  'date'
        },
        {
				"id":	'riMaintenanceListGrid19',
            "alignment": 'center',
            "dataField": 'unitOfMeasure',
            "dataType":  'string',
            "caption":   lang["UNIT_OF_MEASURE"]
        },
        {
				"id":	'riMaintenanceListGrid20',
            "alignment": 'center',
            "dataField": 'poNumber',
            "dataType":  'string',
            "caption":   lang["PO_NUMBER"]
        },
        {
				"id":	'riMaintenanceListGrid21',
            "alignment": 'center',
            "dataField": 'releaseNum',
            "dataType":  'number',
            "caption":   lang["RELEASE_NUMBER"]
        },
        {
				"id":	'riMaintenanceListGrid22',
            "alignment": 'center',
            "dataField": 'lineNumber',
            "dataType":  'number',
            "caption":   lang["PO_LINE_NUMBER"]
        },
        {
				"id":	'riMaintenanceListGrid23',
            "alignment": 'center',
            "dataField": 'purchPrice',
            "dataType":  'number',
            "caption":   lang["PO_UNIT_COST"]
        },
        {
				"id":	'riMaintenanceListGrid24',
            "alignment": 'center',
            "dataField": 'receiptLine',
            "dataType":  'number',
            "caption":   lang["RECEIPT_LINE"]
        },
        {
				"id":	'riMaintenanceListGrid25',
            "alignment": 'center',
            "dataField": 'inspBy',
            "dataType":  'string',
            "caption":   lang["INSPECTED_BY"]
        },
        {
				"id":	'riMaintenanceListGrid26',
            "alignment": 'center',
            "dataField": 'inspByName',
            "dataType":  'string',
            "caption":   lang["INSPECTED_BY_NAME"]
        },
        {
				"id":	'riMaintenanceListGrid27',
            "alignment": 'center',
            "dataField": 'dateInsp',
            "caption":   lang["DATE_INSPECTION_STARTED"],
            "dataType":  'date'
        },
        {
				"id":	'riMaintenanceListGrid28',
            "alignment": 'center',
            "dataField": 'qtyAccepted',
            "dataType":  'number',
            "caption":   lang["QUANTITY_ACCEPTED"]
        },
        {
				"id":	'riMaintenanceListGrid29',
            "alignment": 'center',
            "dataField": 'qtyRejected',
            "dataType":  'number',
            "caption":   lang["QUANTITY_RTV"]
        },
        {
				"id":	'riMaintenanceListGrid30',
            "alignment": 'center',
            "dataField": 'qtyMrb',
            "dataType":  'number',
            "caption":   lang["QUANTITY_NCR"]
        },
        {
				"id":	'riMaintenanceListGrid31',
            "alignment": 'center',
            "dataField": 'qtyScrap',
            "dataType":  'number',
            "caption":   lang["QUANTITY_SCRAPPED"]
        },
        {
				"id":	'riMaintenanceListGrid32',
            "alignment": 'center',
            "dataField": 'qtyDestroyed',
            "dataType":  'number',
            "caption":   lang["QUANTITY_DESTROYED_IN_TEST"]
        },
        {
				"id":	'riMaintenanceListGrid33',
            "alignment": 'center',
            "dataField": 'factoryCode',
            "dataType":  'string',
            "caption":   lang["FACTORY_CODE"]
        },
        {
				"id":	'riMaintenanceListGrid34',
            "alignment": 'center',
            "dataField": 'country',
            "dataType":  'string',
            "caption":   lang["COUNTRY_OF_ORIGIN"]
        },
        {
				"id":	'riMaintenanceListGrid35',
            "alignment": 'center',
            "dataField": 'countryOfMelt',
            "dataType":  'string',
            "caption":   lang["COUNTRY_OF_MELT"]
        },
        {
				"id":	'riMaintenanceListGrid36',
            "alignment": 'center',
            "dataField": 'workOrder',
            "dataType":  'string',
            "caption":   lang["WORK_ORDER"]
        },
        {
				"id":	'riMaintenanceListGrid37',
            "alignment": 'center',
            "dataField": 'stepOrder',
            "dataType":  'number',
            "caption":   lang["OPERATION_STEP_ORDER"]
        },
        {
				"id":	'riMaintenanceListGrid38',
            "alignment": 'center',
            "dataField": 'stepOrderDesc',
            "dataType":  'string',
            "caption":   lang["OPERATION_STEP_ORDER_DESCRIPTION"]
        },
        {
				"id":	'riMaintenanceListGrid39',
            "alignment": 'center',
            "dataField": 'location',
            "dataType":  'string',
            "caption":   lang["LOCATION_CODE"]
        },
        {
				"id":	'riMaintenanceListGrid40',
            "alignment": 'center',
            "dataField": 'partBuyer',
            "dataType":  'string',
            "caption":   lang["BUYER"]
        },
        {
				"id":	'riMaintenanceListGrid41',
            "alignment": 'center',
            "dataField": 'warehouse',
            "dataType":  'string',
            "caption":   lang["WAREHOUSE"]
        },
        {
				"id":	'riMaintenanceListGrid42',
            "alignment": 'center',
            "dataField": 'dateCompleted',
            "caption":   lang["DATE_COMPLETED"],
            "dataType":  'date'
        },
        {
				"id":	'riMaintenanceListGrid43',
            "alignment": 'center',
            "dataField": 'wdsProject',
            "dataType":  'string',
            "caption":   lang["PROJECT"]
        },
        {
				"id":	'riMaintenanceListGrid44',
            "alignment": 'center',
            "dataField": 'wdsProjectDesc',
            "dataType":  'string',
            "caption":   lang["PROJECT_DESC"]
        },
        {
				"id":	'riMaintenanceListGrid45',
            "alignment": 'center',
            "dataField": 'contract',
            "dataType":  'string',
            "caption":   lang["CONTRACT"]
        },
        {
				"id":	'riMaintenanceListGrid46',
            "alignment": 'center',
            "dataField": 'partRevision',
            "dataType":  'string',
            "caption":   lang["PART_REVISION"]
        },
        {
				"id":	'riMaintenanceListGrid47',
            "alignment": 'center',
            "dataField": 'qtyOpen',
            "dataType":  'number',
            "caption":   lang["QUANTITY_OPEN"]
        },
        {
				"id":	'riMaintenanceListGrid48',
            "alignment": 'center',
            "dataField": 'inspRequired',
            "dataType":  'string',
            "caption":   lang["INSPECTION_REQUIRED"]
        },
        {
				"id":	'riMaintenanceListGrid49',
            "alignment": 'center',
            "dataField": 'dateRec',
            "caption":   lang["DATE_RECEIVED"],
            "dataType":  'date'
        },
        {
				"id":	'riMaintenanceListGrid50',
            "alignment": 'center',
            "dataField": 'timeSpent',
            "dataType":  'number',
            "caption":   lang["TIME_SPENT"]
        },
        {
				"id":	'riMaintenanceListGrid51',
            "alignment": 'center',
            "dataField": 'commRefNum',
            "dataType":  'string',
            "caption":   lang["COMMODITY_CODE"]
        },
        {
				"id":	'riMaintenanceListGrid52',
            "alignment": 'center',
            "dataField": 'partGroup',
            "dataType":  'string',
            "caption":   lang["PART_GROUP"]
        },
        {
				"id":	'riMaintenanceListGrid53',
            "alignment": 'center',
            "dataField": 'currentOperation',
            "dataType":  'string',
            "caption":   lang["CURRENT_OPERATION"]
        },
        {
				"id":	'riMaintenanceListGrid54',
            "alignment": 'center',
            "dataField": 'currentOperDesc',
            "dataType":  'string',
            "caption":   lang["CURRENT_OPERATION_DESCRIPTION"]
        },
        {
				"id":	'riMaintenanceListGrid55',
            "alignment": 'center',
            "dataField": 'hostOrderNumber',
            "dataType":  'string',
            "caption":   lang["HOST_ORDER_NUMBER"]
        },
        {
				"id":	'riMaintenanceListGrid56',
            "alignment": 'center',
            "dataField": 'isSerialized',
            "dataType":  'string',
            "caption":   lang["SERIALIZED_RECEIPT"]
        },
        {
				"id":	'riMaintenanceListGrid57',
            "alignment": 'center',
            "dataField": 'srcDateInserted',
            "caption":   lang["DATE_SOURCE_INSERTED"],
            "dataType":  'date'
        },
        {
				"id":	'riMaintenanceListGrid58',
            "alignment": 'center',
            "dataField": 'iitype',
            "dataType":  'string',
            "caption":   lang["INSPECTION_TYPE"]
        },
        {
				"id":	'riMaintenanceListGrid59',
            "alignment": 'center',
            "dataField": 'startedBy',
            "dataType":  'string',
            "caption":   lang["STARTED_BY"]
        },
        {
				"id":	'riMaintenanceListGrid60',
            "alignment": 'center',
            "dataField": 'whoModified',
            "dataType":  'string',
            "caption":   lang["REVISED_BY"]
        },
        {
				"id":	'riMaintenanceListGrid61',
            "alignment": 'center',
            "dataField": 'autoReceiver',
            "dataType":  'string',
            "caption":   lang["AUTOMATED_RECEIVER"]
        },
        {
				"id":	'riMaintenanceListGrid62',
            "alignment": 'center',
            "dataField": 'programCode',
            "dataType":  'string',
            "caption":   lang["PROGRAM_CODE"]
        },
        {
				"id":	'riMaintenanceListGrid63',
            "alignment": 'center',
            "dataField": 'reinspect',
            "dataType":  'string',
            "caption":   lang["REINSPECTION"]
        },
        {
				"id":	'riMaintenanceListGrid64',
            "alignment": 'center',
            "dataField": 'hasInspectorAttach',
            "dataType":  'string',
            "caption":   lang["HAS_INSPECTORS_REMARK_ATTACHMENT"]
        },
        {
				"id":	'riMaintenanceListGrid65',
            "alignment": 'center',
            "dataField": 'ardNumber',
            "dataType":  'string',
            "caption":   lang["ALTERNATE_REJECTION_DOCUMENT"]
        },
        {
				"id":	'riMaintenanceListGrid66',
            "alignment": 'center',
            "dataField": 'dateCreated',
            "caption":   lang["DATE_CREATED"],
            "dataType":  'date'
        },
        {
				"id":	'riMaintenanceListGrid67',
            "alignment": 'center',
            "dataField": 'contractHeader',
            "dataType":  'string',
            "caption":   lang["PO_CONTRACT_HEADER"]
        },
        {
				"id":	'riMaintenanceListGrid68',
            "alignment": 'center',
            "dataField": 'contractLineItem',
            "dataType":  'number',
            "caption":   lang["PO_CONTRACT_LINE_ITEM"]
        },
        {
				"id":	'riMaintenanceListGrid69',
            "alignment": 'center',
            "dataField": 'priorityRating',
            "dataType":  'string',
            "caption":   lang["PO_PRIORITY_RATING"]
        },
        {
				"id":	'riMaintenanceListGrid70',
            "alignment": 'center',
            "dataField": 'salesOrderNumber',
            "dataType":  'string',
            "caption":   lang["SALES_ORDER_NUMBER"]
        },
        {
				"id":	'riMaintenanceListGrid71',
            "alignment": 'center',
            "dataField": 'salesOrderLineNumber',
            "dataType":  'string',
            "caption":   lang["SALES_ORDER_LINE_NUMBER"]
        },
        {
				"id":	'riMaintenanceListGrid72',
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
				"id":	'riMaintenanceListGrid73',
            "alignment": 'center',
            "dataField": 'hostOrganization',
            "dataType":  'string',
            "caption":   lang["HOST_ORGANIZATION"]
        },
        {
				"id":	'riMaintenanceListGrid74',
            "alignment": 'center',
            "dataField": 'skippable',
            "dataType":  'string',
            "caption":   lang["SKIPPABLE"]
        },
        {
				"id":	'riMaintenanceListGrid75',
            "alignment": 'center',
            "dataField": 'lotsSkipped',
            "dataType":  'number',
            "caption":   lang["LOTS_SKIPPED"]
        },
        {
				"id":	'riMaintenanceListGrid76',
            "alignment": 'center',
            "dataField": 'skipFrequency',
            "dataType":  'number',
            "caption":   lang["SKIP_LOTS"]
        },
        {
				"id":	'riMaintenanceListGrid77',
            "alignment": 'center',
            "dataField": 'qualLotsCompl',
            "dataType":  'number',
            "caption":   lang["QUALIFYING_LOTS_COMPLETED"]
        },
        {
				"id":	'riMaintenanceListGrid78',
            "alignment": 'center',
            "dataField": 'qualLotsReq',
            "dataType":  'number',
            "caption":   lang["QUALIFYING_LOTS_REQUESTED"]
        },
        {
				"id":	'riMaintenanceListGrid79',
            "alignment": 'center',
            "dataField": 'srcsn',
            "dataType":  'number',
            "caption":   lang["SOURCE_INSPECTION"]
        },
        {
				"id":	'riMaintenanceListGrid80',
            "alignment": 'center',
            "dataField": 'whoResp',
            "dataType":  'string',
            "caption":   lang["ASSIGNED_TO"]
        },
        {
				"id":	'riMaintenanceListGrid81',
            "alignment": 'center',
            "dataField": 'dateSourceInspDue',
            "dataType":  'string',
            "caption":   lang["DATE_SOURCE_INSPECTION_DUE"]
        },
        {
            "alignment": 'center',
            "dataField": 'receiptNum',
            "dataType":  'string',
            "caption":   lang["RECEIPT_NUMBER"]
        },
        {
            "id":	'riMaintenanceListGrid82',
            "alignment": 'center',
            "dataField": 'fromHost',
            "dataType":  'string',
            "caption":   lang["FROM_HOST"]
        }
        ];
        return columns;
    }

    queryRIList(params) {
        return this.angularDataService.queryRIList(params).pipe(map(response => response.body));
    }

    // dateToFrmtDateDetailed(dateObj) {
    //     if (dateObj) {
    //         let date = new Date(dateObj);
    //         let str = "" + (date.getMonth() + 1);
    //         let pad = "00";
    //         let month = pad.substring(0, pad.length - str.length) + str;
    //         str = "" + date.getDate();
    //         let day = pad.substring(0, pad.length - str.length) + str;
    //         pad = "0000";
    //         str = "" + date.getFullYear();
    //         let year = pad.substring(0, pad.length - str.length) + str;
    //         pad = "00";
    //         str = "" + date.getHours();
    //         let hours = pad.substring(0, pad.length - str.length) + str;
    //         str = "" + date.getMinutes();
    //         let minutes = pad.substring(0, pad.length - str.length) + str;
    //         str = "" + date.getSeconds();
    //         let seconds = pad.substring(0, pad.length - str.length) + str;
    //         let amOrPm = hours >= 12 ? ' pm' : ' am';

    //         let frmtDate = (month + '/' + day + '/' + year + " " + hours + ":" + minutes + ":" + seconds + amOrPm);
    //         return frmtDate;
    //     } else {
    //         return null;
    //     }
    // }

}


