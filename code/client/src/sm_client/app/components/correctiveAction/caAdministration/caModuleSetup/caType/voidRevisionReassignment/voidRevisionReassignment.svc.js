// LINT_TAG 23BB38D2C2B870A6B10DE93C5C3711E4ED2143C379ED9F1CD979ACFB7DBD8A37
'use strict';

class VoidRevisionReassignmentService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new VoidRevisionReassignmentService(dataService);
    }
}

VoidRevisionReassignmentService.factory.$inject = ['dataService'];
export default VoidRevisionReassignmentService;