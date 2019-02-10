// LINT_TAG 2FE04622B54548AA9D1BA212045E52B17C1B48A42A0CE0CD216A333C8E506BAC
'use strict';

class ChVoidRevisionReassignmentService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new ChVoidRevisionReassignmentService(dataService);
    }
}

ChVoidRevisionReassignmentService.factory.$inject = ['dataService'];
export default ChVoidRevisionReassignmentService;