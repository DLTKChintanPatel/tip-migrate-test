// LINT_TAG 87218858C8A36BA6B4AC0EBEA647A86EF53C2C948475D8F0FAFCBCD82CBA3960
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
