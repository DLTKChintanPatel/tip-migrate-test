// LINT_TAG B0152B65622EC6BF39953F2EB9F60C4918A48AFEE4336FB67DB7AF36660B242D
'use strict';

class RiMaintenanceSerialNumberService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getSerialGridColumns(lang) {
        let columns = [{
            "alignment": 'center',
            "dataField": 'beginningSn',
            "caption": lang.SERIAL_NUMBER,
            "allowEditing": false
        }];
        return columns;
    }

    static factory(dataService) {
        return new RiMaintenanceSerialNumberService(dataService);
    }
}

RiMaintenanceSerialNumberService.factory.$inject = ['dataService'];
export default RiMaintenanceSerialNumberService;
