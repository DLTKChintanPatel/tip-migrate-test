// LINT_TAG B5EC843C47EB270021FD09B83A4E760332F376A76C89809E812D7DE33EB3DFE9
'use strict';

class TcmHostInventoryListService {
    constructor(dataService) {
        this.dataService = dataService;
    }


    getGLotTransactionsList(params) {

    }


    getListGridColumns ( lang, self = this ) {
        return [
            {
                "alignment": 'center',
                "dataField": 'commonStockFl',
                "dataType":  'string',
                "caption":   lang.COMMON_STOCK_FLAG
            },
            {
                "alignment": 'center',
                "dataField": 'expirationDate',
                "dataType":  'date',
                "caption":   lang.EXPIRATION_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'hostLastImportDate',
                "dataType":  'date',
                "caption":   lang.HOST_LAST_IMPORT_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'hostOrganization',
                "dataType":  'string',
                "caption":   lang.HOST_ORGANIZATION
            },
            {
                "alignment": 'center',
                "dataField": 'invAbbr',
                "dataType":  'string',
                "caption":   lang.INVENTORY_ABBREVIATIONS
            },
            {
                "alignment": 'center',
                "dataField": 'locationDescription',
                "dataType":  'string',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'locator',
                "dataType":  'string',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'locatorId',
                "dataType":  'string',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'lotNumber',
                "dataType":  'string',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "dataType":  'string',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "dataType":  'string',
                "caption":   lang.PART_NUMBER

            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "dataType":  'string',
                "caption":   lang.PART_NUMBER

            },
            {
                "alignment": 'center',
                "dataField": 'planningGroup',
                "dataType":  'string',
                "caption":   lang.PART_NUMBER

            },
            {
                "alignment": 'center',
                "dataField": 'projectId',
                "dataType":  'string',
                "caption":   lang.PART_NUMBER

            },
            {
                "alignment": 'center',
                "dataField": 'projectId',
                "dataType":  'string',
                "caption":   lang.PART_NUMBER

            },
            {
                "alignment": 'center',
                "dataField": 'rack',
                "dataType":  'string',
                "caption":   lang.PART_NUMBER

            },
            {
                "alignment": 'center',
                "dataField": 'rawInv',
                "dataType":  'string',
                "caption":   lang.PART_NUMBER

            },
            {
                "alignment": 'center',
                "dataField": 'row',
                "dataType":  'string',
                "caption":   lang.PART_NUMBER

            },
            {
                "alignment": 'center',
                "dataField": 'subInv',
                "dataType":  'string',
                "caption":   lang.PART_NUMBER

            },
            {
                "alignment": 'center',
                "dataField": 'transactionQuantity',
                "dataType":  'number',
                "caption":   lang.PART_NUMBER

            },
            {
                "alignment": 'center',
                "dataField": 'unitOfMeasure',
                "dataType":  'number',
                "caption":   lang.PART_NUMBER

            },
            {
                "alignment": 'center',
                "dataField": 'warehouse',
                "dataType":  'number',
                "caption":   lang.PART_NUMBER

            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "dataType":  'number',
                "caption":   lang.PART_NUMBER

            },
            {
                "alignment": 'center',
                "dataField": 'comStockInv',
                "dataType":  'number',
                "caption":   lang.PART_NUMBER

            },

        ]
    }
    
    static factory(dataService) {
        return new TcmHostInventoryListService(dataService);
    }
}

TcmHostInventoryListService.factory.$inject = [ 'dataService' ];
export default TcmHostInventoryListService;