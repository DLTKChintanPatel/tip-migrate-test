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
            "caption":   lang["DATE_MRP_NEEDED"],
            "dataType":  'date'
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
            "caption":   lang["DATE_INSPECTION_STARTED"],
            "dataType":  'date'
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
            "caption":   lang["DATE_COMPLETED"],
            "dataType":  'date'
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
            "caption":   lang["DATE_RECEIVED"],
            "dataType":  'date'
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
            "caption":   lang["DATE_SOURCE_INSERTED"],
            "dataType":  'date'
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
            "caption":   lang["DATE_CREATED"],
            "dataType":  'date'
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


