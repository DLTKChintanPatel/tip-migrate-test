// LINT_TAG 98DB9327CA9F30BCA1516AA97F9E38532B1B7D6EF587AAA2D75078F45F5B08F9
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