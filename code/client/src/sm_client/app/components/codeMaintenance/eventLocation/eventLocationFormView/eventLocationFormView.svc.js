// LINT_TAG A4E80D1641DB16642CBC34E0F1780279A7E1ABE7F69071CFEC602F0AB83B01C2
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
