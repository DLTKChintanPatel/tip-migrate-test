// LINT_TAG DBBBCC0C18726385777C1C66B2C29EB88B4EEA8AB949067EBCCC464895A89180
'use strict';

class RiWarningScheduleService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new RiWarningScheduleService(dataService);
    }
}

RiWarningScheduleService.factory.$inject = [ 'dataService' ];
export default RiWarningScheduleService;