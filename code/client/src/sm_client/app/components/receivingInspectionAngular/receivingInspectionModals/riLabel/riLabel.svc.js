// LINT_TAG 39D48271D19169C1A5EC479E12E3ED788C4AC8FCF5774CB72850D49321C35498
'use strict';

class riLabelService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new riLabelService(dataService);
    }

    downloadRiLabel( params ) {
        return this.dataService.downloadRiLabel(params);
    }

    getSeiralListColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'serialNumber',
                "caption":   lang.SERIAL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'dispCode',
                "caption":   lang.DISPOSITION_CODE
            }
        ];
        return columns;
    }
}

riLabelService.factory.$inject = [ 'dataService' ];
export default riLabelService;
