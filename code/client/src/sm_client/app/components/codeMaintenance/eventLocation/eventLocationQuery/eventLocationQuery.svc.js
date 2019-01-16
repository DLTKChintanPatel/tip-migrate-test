// LINT_TAG E9082E6C089EB4A0CB8381D1ABED110BB171240B50F74E095F21EC8196A24D9E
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
