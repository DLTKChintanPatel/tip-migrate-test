// LINT_TAG FB73F1A568CC7BB79B5CA69608AF0639369381B1FD2D34D04F9F366DA108EE44
'use strict';

class ReceivingInspectionIdentificationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getRIIdent(params) {
        return this.dataService.getRIIdent(params).then(result => result.data);
    }

    saveRITransactList(params) {
        return this.dataService.saveRITransactList(params).then(result => result.data);
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'lotQty',
                "caption":   lang.LOT_QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'scheduleDate',
                "dataType":  'date',
                "caption":   lang.DATE_SCHEDULED
            },
            {
                "alignment": 'center',
                "dataField": 'dateOrgPromised',
                "dataType":  'date',
                "caption":   lang.DATE_ORIGINALLY_PROMISED
            },
            {
                "alignment": 'center',
                "dataField": 'hostOrderNumber',
                "caption":   lang.HOST_ORDER_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'shipmentNum',
                "caption":   lang.SHIPMENT_NUMBER
            },
        ];
        return columns;
    }

    static factory(dataService) {
        return new ReceivingInspectionIdentificationService(dataService);
    }
}

ReceivingInspectionIdentificationService.factory.$inject = [ 'dataService' ];
export default ReceivingInspectionIdentificationService;
