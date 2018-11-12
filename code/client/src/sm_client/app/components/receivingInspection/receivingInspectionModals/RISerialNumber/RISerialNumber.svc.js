// LINT_TAG A0B4329623B522C23BF6E960D7B767E1229C4036355F5935DC3ED727A2FF2262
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
