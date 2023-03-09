// LINT_TAG 60AF8A08F4BB551BDF395FC320BD2E6DF698E9A9023550DDBA706263A31DF676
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

    getItemMaster(params, hideLoadPanel) {
        return this.dataService.getItemMaster(params, hideLoadPanel).then(result => result.data);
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
