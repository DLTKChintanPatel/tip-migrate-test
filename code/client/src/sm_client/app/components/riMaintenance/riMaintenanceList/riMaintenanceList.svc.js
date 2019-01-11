// LINT_TAG 8B90E76BF70F8B5998ED8E0DB72B5D77D580CE2C33F12298BE7F79F29CC1D47A
'use strict';

class ReceivingInspectionListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [{
                alignment: 'center',
                dataField: 'receiverNum',
                caption: lang.RECEIVER_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'risn',
                caption: lang.RISN
            },
            {
                alignment: 'center',
                dataField: 'inspOrigin',
                caption: lang.INSPECTION_ORIGIN
            },
            {
                alignment: 'center',
                dataField: 'inspStatus',
                caption: lang.INSPECTION_STATUS
            },
            {
                alignment: 'center',
                dataField: 'inspPriority',
                caption: lang.PRIORITY
            },
            {
                alignment: 'center',
                dataField: 'partIsOnHold',
                caption: lang.PART_IS_ON_HOLD
            },
            {
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang.PART_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'partDesc',
                caption: lang.PART_DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'lotQty',
                caption: lang.LOT_QUANTITY
            },
            {
                alignment: 'center',
                dataField: 'partCriticalityCode',
                caption: lang.PART_CRITICALITY_CODE
            },
            {
                alignment: 'center',
                dataField: 'partFamily',
                caption: lang.PART_FAMILY
            },
            {
                alignment: 'center',
                dataField: 'supplier',
                caption: lang.SUPPLIER
            },
            {
                alignment: 'center',
                dataField: 'vname',
                caption: lang.SUPPLIER_NAME
            },
            {
                alignment: 'center',
                dataField: 'siteCode',
                caption: lang.SITE_CODE
            },
            {
                alignment: 'center',
                dataField: 'supplierPartNumber',
                caption: lang.SUPPLIER_PART_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'manufacturer',
                caption: lang.MANUFACTURER
            },
            {
                alignment: 'center',
                dataField: 'mfgPartNumber',
                caption: lang.MANUFACTURER_PART_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'mfgCageCode',
                caption: lang.MANUFACTURER_CAGE_CODE
            },
            {
                alignment: 'center',
                dataField: 'dueDate',
                caption: lang.DATE_MRP_NEEDED,
                calculateCellValue: (data) => {
                    let cellValue = (data) ? this.dateToFrmtDateDetailed(data.dueDate) : '';
                    return cellValue;
                },
            },
            {
                alignment: 'center',
                dataField: 'unitOfMeasure',
                caption: lang.UNIT_OF_MEASURE
            },
            {
                alignment: 'center',
                dataField: 'poNumber',
                caption: lang.PO_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'releaseNum',
                caption: lang.RELEASE_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'lineNumber',
                caption: lang.PO_LINE_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'purchPrice',
                caption: lang.PO_UNIT_COST
            },
            {
                alignment: 'center',
                dataField: 'receiptLine',
                caption: lang.RECEIPT_LINE
            },
            {
                alignment: 'center',
                dataField: 'inspBy',
                caption: lang.INSPECTED_BY
            },
            {
                alignment: 'center',
                dataField: 'inspByName',
                caption: lang.INSPECTED_BY_NAME
            },
            {
                alignment: 'center',
                dataField: 'dateInsp',
                caption: lang.DATE_INSPECTION_STARTED,
                calculateCellValue: (data) => {
                    let cellValue = (data) ? this.dateToFrmtDateDetailed(data.dateInsp) : '';
                    return cellValue;
                },
            },
            {
                alignment: 'center',
                dataField: 'qtyAccepted',
                caption: lang.QUANTITY_ACCEPTED
            },
            {
                alignment: 'center',
                dataField: 'qtyRejected',
                caption: lang.QUANTITY_RTV
            },
            {
                alignment: 'center',
                dataField: 'qtyMrb',
                caption: lang.QUANTITY_NCR
            },
            {
                alignment: 'center',
                dataField: 'qtyScrap',
                caption: lang.QUANTITY_SCRAPPED
            },
            {
                alignment: 'center',
                dataField: 'qtyDestroyed',
                caption: lang.QUANTITY_DESTROYED_IN_TEST
            },
            {
                alignment: 'center',
                dataField: 'factoryCode',
                caption: lang.FACTORY_CODE
            },
            {
                alignment: 'center',
                dataField: 'country',
                caption: lang.COUNTRY_OF_ORIGIN
            },
            {
                alignment: 'center',
                dataField: 'countryOfMelt',
                caption: lang.COUNTRY_OF_MELT
            },
            {
                alignment: 'center',
                dataField: 'workOrder',
                caption: lang.WORK_ORDER
            },
            {
                alignment: 'center',
                dataField: 'stepOrder',
                caption: lang.OPERATION_STEP_ORDER
            },
            {
                alignment: 'center',
                dataField: 'stepOrderDesc',
                caption: lang.OPERATION_STEP_ORDER_DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'location',
                caption: lang.LOCATION_CODE
            },
            {
                alignment: 'center',
                dataField: 'partBuyer',
                caption: lang.BUYER
            },
            {
                alignment: 'center',
                dataField: 'warehouse',
                caption: lang.WAREHOUSE
            },
            {
                alignment: 'center',
                dataField: 'dateCompleted',
                caption: lang.DATE_COMPLETED,
                calculateCellValue: (data) => {
                    let cellValue = (data) ? this.dateToFrmtDateDetailed(data.dateCompleted) : '';
                    return cellValue;
                },
            },
            {
                alignment: 'center',
                dataField: 'wdsProject',
                caption: lang.PROJECT
            },
            {
                alignment: 'center',
                dataField: 'contract',
                caption: lang.CONTRACT
            },
            {
                alignment: 'center',
                dataField: 'partRevision',
                caption: lang.PART_REVISION
            },
            {
                alignment: 'center',
                dataField: 'qtyOpen',
                caption: lang.QUANTITY_OPEN
            },
            {
                alignment: 'center',
                dataField: 'inspRequired',
                caption: lang.INSPECTION_REQUIRED
            },
            {
                alignment: 'center',
                dataField: 'dateRec',
                caption: lang.DATE_RECEIVED,
                calculateCellValue: (data) => {
                    let cellValue = (data) ? this.dateToFrmtDateDetailed(data.dateRec) : '';
                    return cellValue;
                },
            },
            {
                alignment: 'center',
                dataField: 'timeSpent',
                caption: lang.TIME_SPENT
            },
            {
                alignment: 'center',
                dataField: 'commRefNum',
                caption: lang.COMMODITY_CODE
            },
            {
                alignment: 'center',
                dataField: 'partGroup',
                caption: lang.PART_GROUP
            },
            {
                alignment: 'center',
                dataField: 'currentOperation',
                caption: lang.CURRENT_OPERATION
            },
            {
                alignment: 'center',
                dataField: 'currentOperDesc',
                caption: lang.CURRENT_OPERATION_DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'hostOrderNumber',
                caption: lang.HOST_ORDER_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'isSerialized',
                caption: lang.SERIALIZED_RECEIPT
            },
            {
                alignment: 'center',
                dataField: 'srcDateInserted',
                caption: lang.DATE_SOURCE_INSERTED,
                calculateCellValue: (data) => {
                    let cellValue = (data) ? this.dateToFrmtDateDetailed(data.srcDateInserted) : '';
                    return cellValue;
                },
            },
            {
                alignment: 'center',
                dataField: 'iitype',
                caption: lang.INSPECTION_TYPE
            },
            {
                alignment: 'center',
                dataField: 'startedBy',
                caption: lang.STARTED_BY
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'autoReceiver',
                caption: lang.AUTOMATED_RECEIVER
            },
            {
                alignment: 'center',
                dataField: 'programCode',
                caption: lang.PROGRAM_CODE
            },
            {
                alignment: 'center',
                dataField: 'reinspect',
                caption: lang.REINSPECTION
            },
            {
                alignment: 'center',
                dataField: 'hasInspectorAttach',
                caption: lang.HAS_INSPECTORS_REMARK_ATTACHMENT
            },
            {
                alignment: 'center',
                dataField: 'ardNumber',
                caption: lang.ALTERNATE_REJECTION_DOCUMENT
            },
            {
                alignment: 'center',
                dataField: 'dateCreated',
                caption: lang.DATE_CREATED,
                calculateCellValue: (data) => {
                    let cellValue = (data) ? this.dateToFrmtDateDetailed(data.dateCreated) : '';
                    return cellValue;
                },
            },
            {
                alignment: 'center',
                dataField: 'contractHeader',
                caption: lang.PO_CONTRACT_HEADER
            },
            {
                alignment: 'center',
                dataField: 'contractLineItem',
                caption: lang.PO_CONTRACT_LINE_ITEM
            },
            {
                alignment: 'center',
                dataField: 'priorityRating',
                caption: lang.PO_PRIORITY_RATING
            },
            {
                alignment: 'center',
                dataField: 'salesOrderNumber',
                caption: lang.SALES_ORDER_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'salesOrderLineNumber',
                caption: lang.SALES_ORDER_LINE_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'customerNumber',
                caption: lang.CUSTOMER
            },
            {
                alignment: 'center',
                dataField: 'hostOrganization',
                caption: lang.HOST_ORGANIZATION
            },
            {
                alignment: 'center',
                dataField: 'skippable',
                caption: lang.SKIPPABLE
            },
            {
                alignment: 'center',
                dataField: 'lotsSkipped',
                caption: lang.LOTS_SKIPPED
            },
            {
                alignment: 'center',
                dataField: 'skipFrequency',
                caption: lang.SKIP_LOTS
            },
            {
                alignment: 'center',
                dataField: 'qualLotsCompl',
                caption: lang.QUALIFYING_LOTS_COMPLETED
            },
            {
                alignment: 'center',
                dataField: 'qualLotsReq',
                caption: lang.QUALIFYING_LOTS_REQUESTED
            },
            {
                alignment: 'center',
                dataField: 'srcsn',
                caption: lang.SOURCE_INSPECTION
            },
        ];
        return columns;
    }
    
    queryRIList(params) {
        return this.dataService.queryRIList(params).then(result => result.data);
    }

    dateToFrmtDateDetailed(dateObj) {
        if (dateObj) {
            let date = new Date(dateObj);
            let str = "" + (date.getMonth() + 1);
            let pad = "00";
            let month = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getDate();
            let day = pad.substring(0, pad.length - str.length) + str;
            pad = "0000";
            str = "" + date.getFullYear();
            let year = pad.substring(0, pad.length - str.length) + str;
            pad = "00";
            str = "" + date.getHours();
            let hours = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getMinutes();
            let minutes = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getSeconds();
            let seconds = pad.substring(0, pad.length - str.length) + str;
            let amOrPm = hours >= 12 ? ' pm' : ' am';

            let frmtDate = (month + '/' + day + '/' + year + " " + hours + ":" + minutes + ":" + seconds + amOrPm);
            return frmtDate;
        } else {
            return null;
        }
    }

    static factory(dataService) {
        return new ReceivingInspectionListService(dataService);
    }
}

ReceivingInspectionListService.factory.$inject = ['dataService'];
export default ReceivingInspectionListService;
