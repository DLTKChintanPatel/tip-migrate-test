// LINT_TAG 4FB025243A0BF734E76E95B7315AFCA73A1792346BF2948481840031E537573E
'use strict';

class RskTypeVoidRevisionReassignmentService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new RskTypeVoidRevisionReassignmentService(dataService);
    }
}

RskTypeVoidRevisionReassignmentService.factory.$inject = ['dataService'];
export default RskTypeVoidRevisionReassignmentService;