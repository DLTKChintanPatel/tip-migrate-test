// LINT_TAG D34CCD7B1894F4532B455FF59FF9A0A1140AE87AB6EC3EDB3C152990208D792A
'use strict';

class EventLocationQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getEventLocationList(params) {
        return this.dataService.getEventLocationListForCodeMaintenance(params).then(result => result.data);
    }

    static factory(dataService) {
        return new EventLocationQueryService(dataService);
    }
}

EventLocationQueryService.factory.$inject = ['dataService'];
export default EventLocationQueryService;
