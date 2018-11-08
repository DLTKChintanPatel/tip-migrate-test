// LINT_TAG 29BB39C352C46958FE92B7986C763BAD97B9316C6B0C1FF6B7DCFE72DE3F54B3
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