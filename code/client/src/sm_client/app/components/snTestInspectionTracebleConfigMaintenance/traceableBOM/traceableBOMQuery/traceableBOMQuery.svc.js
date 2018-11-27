// LINT_TAG B78264A0010D71872A535BF70022CF3091A35CC1C1FBF7FF8ED403BC21486E1D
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