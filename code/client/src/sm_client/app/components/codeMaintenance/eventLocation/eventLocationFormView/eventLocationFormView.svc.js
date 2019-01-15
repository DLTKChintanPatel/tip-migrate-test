// LINT_TAG AB0A54FEEC272548F462B77FB0D976BF0097CC42A5F749C1B9AC5D30156CE881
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
