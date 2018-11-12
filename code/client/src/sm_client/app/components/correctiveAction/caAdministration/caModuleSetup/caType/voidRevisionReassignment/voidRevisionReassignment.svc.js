// LINT_TAG 37F0A2158D790B1A2D3D718C563766632D6121F6102C5DA5BC9D6A8D6FDDA568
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