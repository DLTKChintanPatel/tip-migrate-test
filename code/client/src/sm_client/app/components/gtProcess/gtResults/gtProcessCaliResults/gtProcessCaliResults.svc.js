// LINT_TAG E61377B66B2845652C27BB5ECC9FA1613E3AE3CCAC99C684D807781C24F77780
'use strict';

class GtProcessCaliResultsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [{
                alignment: 'center',
                dataField: 'ncnumber',
                caption: lang.NC_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'ncStatus',
                caption: lang.STATUS
            },
            {
                alignment: 'center',
                dataField: 'ncQtyNc',
                caption: lang.QUANTITY
            },
            {
                alignment: 'center',
                dataField: 'modLinkFrom',
                caption: lang.LINKED_MODULE
            },
        ];
        return columns;
    }

    getGtCalibrationRecord(request){
        return this.dataService.getGtCalibrationRecord(request).then(result => result.data);
    }

    getGtStdToolsUsed(request){
        return this.dataService.getGtStdToolsUsed(request).then(result => result.data);
    }

    static factory(dataService) {
        return new GtProcessCaliResultsService(dataService);
    }
}

GtProcessCaliResultsService.factory.$inject = ['dataService'];
export default GtProcessCaliResultsService;
