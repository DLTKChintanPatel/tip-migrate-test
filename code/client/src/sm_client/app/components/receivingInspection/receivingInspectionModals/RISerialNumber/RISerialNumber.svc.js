// LINT_TAG C77CB232B29A31F9B8B660FA8AD9EBED7A7FCC3E96DD5CF296EF69B65AB9D76D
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
