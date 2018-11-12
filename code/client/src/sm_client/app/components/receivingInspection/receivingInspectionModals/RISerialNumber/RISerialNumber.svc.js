// LINT_TAG B8F47D849DD7D9ADD68468A3C76275220DF91E769028883CF836BD9277BC4134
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
