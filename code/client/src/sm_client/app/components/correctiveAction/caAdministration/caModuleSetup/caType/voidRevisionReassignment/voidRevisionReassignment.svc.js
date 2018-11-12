// LINT_TAG EC6CA175154FCCDD88F15C318BA4F18965505293619FFCFBBCECF1B2979968AE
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