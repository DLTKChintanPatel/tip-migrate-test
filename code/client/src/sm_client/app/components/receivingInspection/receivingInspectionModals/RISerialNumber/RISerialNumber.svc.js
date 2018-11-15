// LINT_TAG 2901F5F8B6073E97F29050A0FCE0FB0B2791BF82FE6CB78C9C38A5634F9323BE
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
