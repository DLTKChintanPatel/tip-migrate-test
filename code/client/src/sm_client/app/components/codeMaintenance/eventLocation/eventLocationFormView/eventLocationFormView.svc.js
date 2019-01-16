// LINT_TAG EB54B426F524F6E568DFF1BB8A8CFC9525BBA3617BEC6D5D762C9B9EA73C46F1
'use strict';

class EventLocationFormViewService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new EventLocationFormViewService(dataService);
    }
}

EventLocationFormViewService.factory.$inject = ['dataService'];
export default EventLocationFormViewService;
