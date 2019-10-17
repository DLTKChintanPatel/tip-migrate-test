// LINT_TAG AA457BB1340387614310AED2891EBE8A2BDCA473BA93D71470719092AF531515
'use strict';

class RiAuditTrailService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getRiRecordAuditList(params) {
        return this.dataService.getRiRecordAuditList(params).then(result => result.data);
    }

    getRiTransactHistList(params) {
        return this.dataService.getRiTransactHistList(params).then(result => result.data);
    }

    getRiIdentAuditTrailListGridColumns(lang) {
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
                dataField: 'partNumber',
                caption: lang.PART_NUMBER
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
                dataType: 'date',
                caption: lang.DATE_MRP_NEEDED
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
                dataField: 'dateInsp',
                dataType: 'date',
                caption: lang.DATE_INSPECTION_STARTED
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
                dataType: 'date',
                caption: lang.DATE_COMPLETED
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
                dataType: 'date',
                caption: lang.DATE_RECEIVED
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
                dataType: 'date',
                caption: lang.DATE_SOURCE_INSERTED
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
                dataType: 'date',
                caption: lang.DATE_CREATED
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
        ];
        return columns;
    }

    getRiTransactAuditTrailListGridColumns(lang) {
        // TODO: update unknown fields with correct data fields
        let columns = [{
                alignment: 'center',
                dataField: 'unknown',
                caption: lang.CONFIGURATION_CREATED
            },
            {
                alignment: 'center',
                dataField: 'beginningSn',
                caption: lang.SERIAL_NUMBER
            },
            {
                name: 'qtySn',
                alignment: 'center',
                dataField: 'qtySn',
                caption: lang.QUANTITY
            },{
                alignment: 'center',
                dataField: 'lotCode',
                caption: lang.LOT_CODE
            },
            {
                alignment: 'center',
                dataField: 'dateCode',
                caption: lang.DATE_CODE
            },
            {
                alignment: 'center',
                dataField: 'heatCode',
                caption: lang.HEAT_CODE
            },
            {
                alignment: 'center',
                dataField: 'traceCode',
                caption: lang.TRACE_CODE
            },
            {
                alignment: 'center',
                dataField: 'shelfLifeExpire',
                caption: lang.SHELF_LIFE_EXPIRATION,
                calculateCellValue: (data) => {
                    let cellValue = (data) ? this.dateToFrmtDateDetailed(data.shelfLifeExpire) : '';
                    return cellValue;
                },
            },
            {
                alignment: 'center',
                dataField: 'manufacturer',
                caption: lang.MANUFACTURER
            },
            {
                alignment: 'center',
                dataField: 'manufacturerDesc',
                caption: lang.MANUFACTURER_DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'systemLot',
                caption: lang.SYSTEM_LOT
            },
            {
                alignment: 'center',
                dataField: 'action',
                caption: lang.DISPOSITION_CODE
            },
            {
                alignment: 'center',
                dataField: 'supplierSn',
                caption: lang.SUPPLIER_SERIAL_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'riNcsn',
                caption: lang.NC_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'unknown',
                caption: lang.STATUS
            },
            {
                alignment: 'center',
                dataField: 'hostOrderNumber',
                caption: lang.HOST_ORDER_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'whoResp',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'dateTransact',
                dataType : 'date',
                caption: lang.DATE_TRANSACTED
            },
            {
                alignment: 'center',
                dataField: 'storedUid',
                caption: lang.STORED_UID
            },
            {
                alignment: 'center',
                dataField: 'concatenatedUid',
                caption: lang.CONCATENATED_UID
            },
            {
                alignment: 'center',
                dataField: 'uidConfirmed',
                caption: lang.UID_CONFIRMED
            },
            {
                alignment: 'center',
                dataField: 'inventoryItemNumber',
                caption: lang.INVENTORY_ITEM_NUMBER
            },
        ];
        return columns;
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
        return new RiAuditTrailService(dataService);
    }
}

RiAuditTrailService.factory.$inject = ['dataService'];
export default RiAuditTrailService;
