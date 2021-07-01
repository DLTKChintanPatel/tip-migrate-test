// LINT_TAG A505482CDB691266DF51E348D78D4181C985A39DDE84AF5782A65C31632C678F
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

    getItemMaster(params) {
        return this.dataService.getItemMaster(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ReceivingInspectionIdentificationService(dataService);
    }
}

ReceivingInspectionIdentificationService.factory.$inject = [ 'dataService' ];
export default ReceivingInspectionIdentificationService;
