// LINT_TAG D37100082900821567AC9360B609242D9C39E0B363D8A84D97BCC27E8C6C3379
'use strict';

class ReceivingInspectionIdentificationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'a',
                caption: lang.LOT_QUANTITY
            },
            {
                alignment: 'center',
                dataField: 'a',
                caption: lang.DATE_SCHEDULED
            },
            {
                alignment: 'center',
                dataField: 'a',
                caption: lang.DATE_ORIGINALLY_PROMISED
            },
            {
                alignment: 'center',
                dataField: 'a',
                caption: lang.HOST_ORDER_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'a',
                caption: lang.SHIPMENT_NUMBER
            },
        ]
        return columns;
    }

    static factory(dataService) {
        return new ReceivingInspectionIdentificationService(dataService);
    }
}

ReceivingInspectionIdentificationService.factory.$inject = ['dataService'];
export default ReceivingInspectionIdentificationService;
