// LINT_TAG 2ECE54237EBEC3287CCD9CD8F73C46F8CF08BAA7069A1104D26A09C1BC826100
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