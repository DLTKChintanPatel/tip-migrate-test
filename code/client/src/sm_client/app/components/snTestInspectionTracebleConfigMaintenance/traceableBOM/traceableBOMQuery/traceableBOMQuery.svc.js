// LINT_TAG 4D99ED295A7D1E1608A30FC7D604AEC2D09689BDF565EF8219D39E3FFE6269D4
'use strict';

class TraceableBOMQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getTraceableBOMList(params) {
        return this.dataService.getTraceableBOMUpperList(params).then(result => result.data);
    }

    static factory(dataService) {
        return new TraceableBOMQueryService(dataService);
    }
}

TraceableBOMQueryService.factory.$inject = ['dataService'];
export default TraceableBOMQueryService;