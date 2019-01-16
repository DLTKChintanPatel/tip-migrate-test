// LINT_TAG 6ADB7C07CA0A310B74B1D432C5DA68405EFBA9F449ECB0394CD55EA45E4AFD74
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
