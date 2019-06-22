// LINT_TAG 5D3FD5FFA4F1BE54F8B6C8FDE7A908850F0786612D37064CEAAD83ED980B8B40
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