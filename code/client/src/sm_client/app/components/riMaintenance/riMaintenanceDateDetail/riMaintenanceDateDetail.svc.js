// LINT_TAG 3D1269AE974D48ACF4E008D9AF890833CFBAF24F7DEEC54B478B552F7314FD2D
'use strict';

class ReceivingInspectionDateDetailService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getRIIdent(params) {
        return this.dataService.getRIIdent(params).then(result => result.data);
    }

    saveRITransactList(params) {
        return this.dataService.saveRITransactList(params).then(result => result.data);
    }

    updateSaveSrReceiver(params) {
        return this.dataService.updateSaveSrReceiver(params).then(result => result.data);
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "allowEditing": true,
                "alignment":    'center',
                "dataField":    'lotQty',
                "dataType":     'number',
                "caption":      lang.LOT_QUANTITY,
            },
            {
                "allowEditing": true,
                "alignment":    'center',
                "dataField":    'scheduleDate',
                "dataType":     'date',
                "caption":      lang.DATE_SCHEDULED
            },
            {
                "allowEditing": true,
                "alignment":    'center',
                "dataField":    'dateOrgPromised',
                "dataType":     'date',
                "caption":      lang.DATE_ORIGINALLY_PROMISED
            },
            {
                "allowEditing": true,
                "alignment":    'center',
                "dataField":    'hostOrderNumber',
                "caption":      lang.HOST_ORDER_NUMBER
            },
            {
                "allowEditing": true,
                "alignment":    'center',
                "dataField":    'shipmentNum',
                "caption":      lang.SHIPMENT_NUMBER
            },
        ];
        return columns;
    }

    static factory(dataService) {
        return new ReceivingInspectionDateDetailService(dataService);
    }
}

ReceivingInspectionDateDetailService.factory.$inject = [ 'dataService' ];
export default ReceivingInspectionDateDetailService;
