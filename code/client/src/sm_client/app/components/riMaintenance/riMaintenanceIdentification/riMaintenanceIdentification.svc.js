// LINT_TAG A204FE9B357741C1134B2D35EDFB49FC3264A0AEC0E622FF5988718EA6F6C878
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

    getListGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'lotQty',
                caption: lang.LOT_QUANTITY
            },
            {
                alignment: 'center',
                dataField: 'scheduleDate',
                caption: lang.DATE_SCHEDULED
            },
            {
                alignment: 'center',
                dataField: 'dateOrgPromised',
                caption: lang.DATE_ORIGINALLY_PROMISED
            },
            {
                alignment: 'center',
                dataField: 'hostOrderNumber',
                caption: lang.HOST_ORDER_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'shipmentNum',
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
