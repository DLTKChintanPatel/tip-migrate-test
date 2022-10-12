// LINT_TAG 847E283F68E593B57BCFA85880542F9332F5E4EA15D6826EDA9E5DCC4223E0D5
'use strict';

class TcmHostInventoryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new TcmHostInventoryService(dataService);
    }
}

TcmHostInventoryService.factory.$inject = [ 'dataService' ];
export default TcmHostInventoryService;