// LINT_TAG 33DBF38AFB5A8D64BBCDCFF17B5835BBB260F5FF4FA5D093D6A91F16A96B52F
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