// LINT_TAG 1E0FF88DBD926994F1F5D23C5571ED072A3E59A71B33B8C815C23EC7853D3289
'use strict';

class RISerialNumberService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getSerialGridColumns(lang) {
        let columns = [{
            "alignment": 'center',
            "dataField": 'serialNumber',
            "caption": lang.SERIAL_NUMBER,
            "allowEditing": false
        }];
        return columns;
    }

    static factory(dataService) {
        return new RISerialNumberService(dataService);
    }
}

RISerialNumberService.factory.$inject = ['dataService'];
export default RISerialNumberService;
