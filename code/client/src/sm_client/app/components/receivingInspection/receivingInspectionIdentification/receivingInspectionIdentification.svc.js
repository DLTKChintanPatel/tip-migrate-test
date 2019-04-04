// LINT_TAG 280949A57E40E6265CD98A75A5BCCB745682BCE38F12531837C80A9B432F56B8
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
                dataType : 'date',
                caption: lang.DATE_SCHEDULED
            },
            {
                alignment: 'center',
                dataField: 'dateOrgPromised',
                dataType : 'date',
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
