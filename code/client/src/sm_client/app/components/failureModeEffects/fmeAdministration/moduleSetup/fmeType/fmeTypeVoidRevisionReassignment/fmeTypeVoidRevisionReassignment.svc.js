// LINT_TAG 7F862046F9E3D14D66A5F2D733F6EC18F5BDF295E0355455654E990DB928F19A
'use strict';

class FmeVoidRevisionReassignmentService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new FmeVoidRevisionReassignmentService(dataService);
    }
}

FmeVoidRevisionReassignmentService.factory.$inject = [ 'dataService' ];

export default FmeVoidRevisionReassignmentService;