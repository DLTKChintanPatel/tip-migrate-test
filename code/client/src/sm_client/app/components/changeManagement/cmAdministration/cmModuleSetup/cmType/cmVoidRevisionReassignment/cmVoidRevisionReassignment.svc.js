// LINT_TAG 8317902AC9716BD721932F546016B5C559637BD7DBCF2CE064ED3D21D7A8D27B
'use strict';

class CmVoidRevisionReassignmentService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new CmVoidRevisionReassignmentService(dataService);
    }
}

CmVoidRevisionReassignmentService.factory.$inject = [ 'dataService' ];
export default CmVoidRevisionReassignmentService;
