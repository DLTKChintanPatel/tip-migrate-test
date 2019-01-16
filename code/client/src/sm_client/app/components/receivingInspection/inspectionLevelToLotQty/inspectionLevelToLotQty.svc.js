// LINT_TAG BD44A2C2766660F6F3576CBB5DB5FF0302F91BE08B4099A90F54563AA8340A43
'use strict';

class InspectionLevelToLotQtyService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new InspectionLevelToLotQtyService(dataService);
    }
}

InspectionLevelToLotQtyService.factory.$inject = ['dataService'];
export default InspectionLevelToLotQtyService;