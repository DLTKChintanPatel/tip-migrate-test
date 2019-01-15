// LINT_TAG 95463A102025CA4731A1B2337916C2CFD5E63C00F070094DA35BE149CED29364
'use strict';

class EventLocationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveOrUpdateRecord(params) {
        return this.dataService.saveOrUpdateEventLocation(params).then(result => result.data);
    }

    static factory(dataService) {
        return new EventLocationService(dataService);
    }
}

EventLocationService.factory.$inject = ['dataService'];
export default EventLocationService;
