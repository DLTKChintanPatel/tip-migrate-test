// LINT_TAG AF4FFE7EAD22B2CC020A012A67196F51CCD603E48841ED22FAF9784EF7F862D5
'use strict';

class TraceableResultService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        // TODO: update unknown fields with correct data fields
        let columns = [{
                alignment: 'center',
                dataField: 'unknown',
                caption: lang.CONFIGURATION_CREATED
            },
            {
                alignment: 'center',
                dataField: 'unknown',
                caption: lang.SERIAL_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'unknown',
                caption: lang.LOT_CODE
            },
            {
                alignment: 'center',
                dataField: 'unknown',
                caption: lang.DATE_CODE
            },
            {
                alignment: 'center',
                dataField: 'unknown',
                caption: lang.HEAT_CODE
            },
            {
                alignment: 'center',
                dataField: 'unknown',
                caption: lang.TRACE_CODE
            },
            {
                alignment: 'center',
                dataField: 'unknown',
                caption: lang.SHELF_LIFE_EXPIRATION
            },
            {
                alignment: 'center',
                dataField: 'unknown',
                caption: lang.MANUFACTURER
            },
            {
                alignment: 'center',
                dataField: 'unknown',
                caption: lang.MANUFACTURER_DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'unknown',
                caption: lang.SYSTEM_LOT
            },
            {
                alignment: 'center',
                dataField: 'unknown',
                caption: lang.DISPOSITION_CODE
            },
            {
                alignment: 'center',
                dataField: 'unknown',
                caption: lang.SUPPLIER_SERIAL_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'unknown',
                caption: lang.NC_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'unknown',
                caption: lang.STATUS
            },
            {
                alignment: 'center',
                dataField: 'unknown',
                caption: lang.HOST_ORDER_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'unknown',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'unknown',
                caption: lang.DATE_TRANSACTED
            },
            {
                alignment: 'center',
                dataField: 'unknown',
                caption: lang.STORED_UID
            },
            {
                alignment: 'center',
                dataField: 'unknown',
                caption: lang.CONCATENATED_UID
            },
            {
                alignment: 'center',
                dataField: 'unknown',
                caption: lang.UID_CONFIRMED
            },
        ];
        return columns;
    }

    static factory(dataService) {
        return new TraceableResultService(dataService);
    }
}

TraceableResultService.factory.$inject = ['dataService'];
export default TraceableResultService;
