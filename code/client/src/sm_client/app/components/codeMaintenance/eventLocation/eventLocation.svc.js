// LINT_TAG E57F21A7AD9416ED6D30D40B9E857DF085BDCC8925578C420BE8D9053925D045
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
