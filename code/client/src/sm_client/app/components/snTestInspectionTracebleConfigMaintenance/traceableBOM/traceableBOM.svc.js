// LINT_TAG CCDF93EA9EF2C49F63F4E4488AB392087BA543F97BB9585AAF7AEC7395C39775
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