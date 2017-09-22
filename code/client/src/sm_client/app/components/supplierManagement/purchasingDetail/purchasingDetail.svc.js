'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class PurchasingDetailService {

    constructor(dataService) {
        this.dataService = dataService;
        this.purchaseData = {};
        this.poLineList = [];
        this.currentPOLine = {};
        this.resetPurchaseDataFilters();
    }

    getPurchaseData(){
        // TODO send purchaseData filters and get back a list of PO number objects.

        return [];
    }

    resetPurchaseDataFilters()
    {
        //Main Page Variables
        this.purchaseData.letterSetupType = "";
        this.purchaseData.businessUnit = "";
        this.purchaseData.poNumber = ""; 
        this.purchaseData.releaseNumber = "";
        this.purchaseData.poLineNumber = "";
        this.purchaseData.shipmentNumber = "";
        this.purchaseData.businessUnit = "";

        // Search Parameters
        this.purchaseData.poNumberSearch = "";   
        this.purchaseData.poLineNumSearch = "";
        this.purchaseData.partNumSearch = "";
        this.purchaseData.releaseNumSearch = "";
        this.purchaseData.shipNumSearch = "";
        this.purchaseData.altPartNumSearch = "";
        this.purchaseData.mfgPartNumSearch = "";
        this.purchaseData.supplierPartNumSearch = "";
        this.purchaseData.supplierSearch = "";
        this.purchaseData.siteCodeSearch = "";
        this.purchaseData.commodityCode = "";
        this.purchaseData.partFamily = "";
        this.purchaseData.partCriticalityCode = "";
        this.purchaseData.partGroup = "";
        this.purchaseData.routeCode = "";
        this.purchaseData.contractHeader = "";
        this.purchaseData.contractLineItem = "";
        this.purchaseData.priorityRating = "";
        this.purchaseData.planningStatus = "";
        this.purchaseData.dateScheduled = null;
        this.purchaseData.poLineStatus = "";
        this.purchaseData.dateOriginallyPromised = null;
        this.purchaseData.purchaseType = "";
        this.purchaseData.dateProcessed = null;
        this.purchaseData.transactionStatus = "";
        this.purchaseData.inspectionRequired = null;
    }

    getReceiptsGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'receiveNumber',
                caption: lang.RECEIVE_NUMBER,
            },
            {
                alignment: 'center',
                dataField: 'dateReceived',
                caption: lang.DATE_RECEIVED,
            },
            {
                alignment: 'center',
                dataField: 'transactionType',
                caption: lang.TRANSACTION_TYPE,
            },
            {
                alignment: 'center',
                dataField: 'project',
                caption: lang.PROJECT,
            },
            {
                alignment: 'center',
                dataField: 'poDistributionId',
                caption: lang.PO_DISTRIBUTION_ID,
            },
            {
                alignment: 'center',
                dataField: 'projectId',
                caption: lang.PROJECT_ID,
            },
            {
                alignment: 'center',
                dataField: 'taskId',
                caption: lang.TASK_ID,
            },
            {
                alignment: 'center',
                dataField: 'lotQuantity',
                caption: lang.LOT_QUANTITY,
            },
            {
                alignment: 'center',
                dataField: 'quantityOrdered',
                caption: lang.QUANTITY_ORDERED,
            },
            {
                alignment: 'center',
                dataField: 'quantityDelivered',
                caption: lang.QUANTITY_DELIVERED,
            },
            {
                alignment: 'center',
                dataField: 'quantityCanceled',
                caption: lang.QUANTITY_CANCELED,
            }
        ];
        return columns;
    }
    
    getGridViewGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT,
            },
            {
                alignment: 'center',
                dataField: 'inspectionRequired',
                caption: lang.INSPECTION_REQUIRED,
            },
            {
                alignment: 'center',
                dataField: 'recordStatus',
                caption: lang.RECORD_STATUS
            },
            {
                alignment: 'center',
                dataField: 'transactionStatus',
                caption: lang.TRANSACTION_STATUS,
            },
            {
                alignment: 'center',
                dataField: 'poNumber',
                caption: lang.PO_NUMBER,
            },
            {
                alignment: 'center',
                dataField: 'alternatePartNumber',
                caption: lang.ALT_PART_NUMBER,
            },
            {
                alignment: 'center',
                dataField: 'partRevision',
                caption: lang.PART_REVISION,
            },
            {
                alignment: 'center',
                dataField: 'partDescription',
                caption: lang.PART_DESCRIPTION,
            },
            {
                alignment: 'center',
                dataField: 'partFamily',
                caption: lang.PART_FAMILY,
            },
            {
                alignment: 'center',
                dataField: 'partCriticalityCode',
                caption: lang.PART_CRITICALITY_CODE,
            },
            {
                alignment: 'center',
                dataField: 'supplier',
                caption: lang.SUPPLIER,
            },
            {
                alignment: 'center',
                dataField: 'supplierName',
                caption: lang.SUPPLIER_NAME,
            },
            {
                alignment: 'center',
                dataField: 'siteCode',
                caption: lang.SITE_CODE,
            },
            {
                alignment: 'center',
                dataField: 'purchaseType',
                caption: lang.PURCHASE_TYPE,
            },
            {
                alignment: 'center',
                dataField: 'contractHeader',
                caption: lang.CONTRACT_HEADER,
            },
            {
                alignment: 'center',
                dataField: 'contractLineItem',
                caption: lang.CONTRACT_LINE_ITEM,
            },
            {
                alignment: 'center',
                dataField: 'priorityRating',
                caption: lang.PRIORITY_RATING,
            },
            {
                alignment: 'center',
                dataField: 'poLineStatus',
                caption: lang.PO_LINE_STATUS,
            },
            {
                alignment: 'center',
                dataField: 'partGroup',
                caption: lang.PART_GROUP,
            },
            {
                alignment: 'center',
                dataField: 'commodityCode',
                caption: lang.COMMODITY_CODE,
            },
            {
                alignment: 'center',
                dataField: 'routeCode',
                caption: lang.ROUTE_CODE,
            },
            {
                alignment: 'center',
                dataField: 'dateProcessed',
                caption: lang.DATE_PROCESSED,
            },
            {
                alignment: 'center',
                dataField: 'dateScheduled',
                caption: lang.DATE_SCHEDULED,
            },
            {
                alignment: 'center',
                dataField: 'datePromised',
                caption: lang.DATE_PROMISED,
            },
            {
                alignment: 'center',
                dataField: 'planningStatus',
                caption: lang.PLANNING_STATUS,
            },
            {
                alignment: 'center',
                dataField: 'revision',
                caption: lang.REVISION,
            },
            {
                alignment: 'center',
                dataField: 'revisedBy',
                caption: lang.REVISED_BY,
            },
            {
                alignment: 'center',
                dataField: 'dateRevised',
                caption: lang.DATE_REVISED,
            },
            {
                alignment: 'center',
                dataField: 'mfgPartNumber',
                caption: lang.MFG_PART_NUMBER,
            },
            {
                alignment: 'center',
                dataField: 'supplierPartNumber',
                caption: lang.SUPPLIER_PART_NUMBER,
            }
        ];
        return columns;
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new PurchasingDetailService(dataService);
    }

}
PurchasingDetailService.factory.$inject = ['dataService'];
export default PurchasingDetailService;