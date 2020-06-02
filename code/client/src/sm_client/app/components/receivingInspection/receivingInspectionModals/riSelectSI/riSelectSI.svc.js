// LINT_TAG 3DE71BB943D473BFE7682AE87F006070CADDD2DAB3E6067571413A8A85765DA6
'use strict';

class riSelectSIService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new riSelectSIService(dataService);
    }

    getRiSelectSIGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'receiverNum',
                "caption":   lang.RECEIVER_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'risn',
                "caption":   lang.RISN
            },
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang.SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'poNumber',
                "caption":   lang.PO_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'releaseNum',
                "caption":   lang.RELEASE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'lineNumber',
                "caption":   lang.PO_LINE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'lotQty',
                "caption":   lang.LOT_QTY
            },
            {
                "alignment": 'center',
                "dataField": 'srcTotalQtyRcvd',
                "caption":   lang.TOTAL_QUANTITY_RECEIVED
            },
            {
                "alignment": 'center',
                "dataField": 'srcRmainQtyAcpt',
                "caption":   lang.REMAINING_QUANTITY_ACCEPTED
            }
        ];
        return columns;
    }
}

riSelectSIService.factory.$inject = [ 'dataService' ];
export default riSelectSIService;
