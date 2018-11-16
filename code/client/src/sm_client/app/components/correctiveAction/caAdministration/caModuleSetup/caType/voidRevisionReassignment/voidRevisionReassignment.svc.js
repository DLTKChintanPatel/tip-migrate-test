// LINT_TAG 7A448DFD7AFB1C565083201B4F259F2C3DDECA04A2FA22C35FD2D4C31BB54DA8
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