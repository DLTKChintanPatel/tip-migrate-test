// LINT_TAG 430F7AC97D9261B64EBC54E9EF17299FC99188143991B2D14A1A1ABD6252F7B
'use strict';

class TraceableBOMService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new TraceableBOMService(dataService);
    }
}

TraceableBOMService.factory.$inject = ['dataService'];
export default TraceableBOMService;