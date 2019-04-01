// LINT_TAG 7876DC20E2B9DA3E041C484CD5363E7E6B22126110735B80A76CD22FACB1808C
'use strict';
class ReceivingInspectionTraceableCodesService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getRIIdent(params) {
        return this.dataService.getRIIdent(params).then(result => result.data);
    }
    
    saveRITransactList(params) {
        return this.dataService.saveRITransactList(params).then(result => result.data);
    }

    updateSaveRiTransact(params) {
        return this.dataService.updateSaveRiTransact(params).then(result => result.data);
    }

    getListGridColumns(lang){
        let columns = [
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'beginningSn',
                caption: lang.SERIAL_NUMBER
            },
            {
                allowEditing: true,
                alignment: 'center',
                dataField: 'dateCode',
                caption: lang.DATE_CODE
            },
            {
                allowEditing: true,
                alignment: 'center',
                dataField: 'lotCode',
                caption: lang.LOT_CODE
            },
            {
                allowEditing: true,
                alignment: 'center',
                dataField: 'heatCode',
                caption: lang.HEAT_CODE
            },
            {
                allowEditing: true,
                alignment: 'center',
                dataType: 'date',
                dataField: 'shelfLifeExpire',
                caption: lang.SHELF_LIFE_EXPIRATION
            },
            {
                allowEditing: true,
                alignment: 'center',
                dataField: 'manufacturer',
                caption: lang.MANUFACTURER
            },
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'manufacturerDesc',
                caption: lang.MANUFACTURER_DESCRIPTION
            },
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'systemLot',
                caption: lang.SYSTEM_LOT
            },
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'traceCode',
                caption: lang.TRACE_CODE
            },
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'qtySn',
                caption: lang.QUANTITY
            },
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'supplierSn',
                caption: lang.SUPPLIER_SERIAL_NUMBER
            },
            // {
            //     alignment: 'center',
            //     dataField: 'revisedBy',
            //     caption: lang.REVISED_BY
            // },
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'riNcsn',
                caption: lang.NC_NUMBER
            },
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'action',
                caption: lang.STATUS
            },
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'dateTransact',
                dataType : 'date',
                caption: lang.DATE_TRANSACTED
            },
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'rawUid',
                caption: lang.STORED_UID
            },
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'concatenatedUid',
                caption: lang.CONCATENATED_UID
            },
        ]
        return columns;
    }

    static factory(dataService) {
        return new ReceivingInspectionTraceableCodesService(dataService);
    }
}

ReceivingInspectionTraceableCodesService.factory.$inject = ['dataService'];
export default ReceivingInspectionTraceableCodesService;
