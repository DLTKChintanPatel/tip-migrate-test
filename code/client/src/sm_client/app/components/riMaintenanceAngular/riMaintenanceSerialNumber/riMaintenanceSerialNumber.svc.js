// LINT_TAG EC019E5E27415C4EC1BACF9F59B9164EC73D529B62F75E55B483A16E11CA5275
'use strict';

class RiMaintenanceSerialNumberService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getSerialGridColumns(lang) {
        let columns = [ {
            "alignment":    'center',
            "dataField":    'beginningSn',
            "caption":      lang.SERIAL_NUMBER,
            "allowEditing": false
        } ];
        return columns;
    }

    static factory(dataService) {
        return new RiMaintenanceSerialNumberService(dataService);
    }
}

RiMaintenanceSerialNumberService.factory.$inject = [ 'dataService' ];
export default RiMaintenanceSerialNumberService;
