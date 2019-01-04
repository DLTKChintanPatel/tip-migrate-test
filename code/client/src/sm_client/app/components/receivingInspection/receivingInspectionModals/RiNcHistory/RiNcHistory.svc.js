// LINT_TAG 782A39874C93CE4CABE64988AF132BABA2F8E0D815358F0F10C5EB3EC1811240
'use strict';

class RiNcHistoryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    riGetRiNcHistory(params) {
        return this.dataService.riGetRiNcHistory(params).then(result => result.data);
    }

    getRiHistoryGridColumns(lang) {
        let columns = [{
                "alignment": 'center',
                "dataField": 'iitype',
                "caption": lang.INSPECTION_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption": lang.SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'dateInsp',
                "caption": lang.DATE_INSPECTION_STARTED
            },
            {
                "alignment": 'center',
                "dataField": 'inspBy',
                "caption": lang.INSPECTED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'qtyAccepted',
                "caption": lang.QUANTITY_ACCEPTED
            },
            {
                "alignment": 'center',
                "dataField": 'qtyRtv',
                "caption": lang.QUANTITY_RTV
            },
            {
                "alignment": 'center',
                "dataField": 'qtyMrb',
                "caption": lang.QUANTITY_NCR
            },
            {
                "alignment": 'center',
                "dataField": 'qtyScrap',
                "caption": lang.QUANTITY_SCRAPPED
            },
            {
                "alignment": 'center',
                "dataField": 'poNumber',
                "caption": lang.PO_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'dateCompleted',
                "caption": lang.DATE_INSPECTION_COMPLETED
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption": lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'inspStatus',
                "caption": lang.INSPECTION_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'factoryCode',
                "caption": lang.FACTORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'warehouse',
                "caption": lang.WAREHOUSE
            },
            {
                "alignment": 'center',
                "dataField": 'manufacturer',
                "caption": lang.MANUFACTURER
            },
            {
                "alignment": 'center',
                "dataField": 'ardNumber',
                "caption": lang.ALTERNATE_REJECTION_DOCUMENT
            },
        ];
        return columns;
    }

    getNcHistoryGridColumns(lang) {
        let columns = [{
                "alignment": 'center',
                "dataField": 'ncSupplier',
                "caption": lang.SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'ncnumber',
                "caption": lang.NC_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'ncQtyNc',
                "caption": lang.QUANTITY_NONCONFORMING
            },
            {
                "alignment": 'center',
                "dataField": 'ncSummary',
                "caption": lang.NC_SUMMARY
            },
            {
                "alignment": 'center',
                "dataField": 'ncDateCreat',
                "caption": lang.DATE_CREATED
            },
            {
                "alignment": 'center',
                "dataField": 'ncPo',
                "caption": lang.PO_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'ncStatus',
                "caption": lang.NC_STATUS
            },
        ];
        return columns;
    }

    static factory(dataService) {
        return new RiNcHistoryService(dataService);
    }
}

RiNcHistoryService.factory.$inject = ['dataService'];
export default RiNcHistoryService;
