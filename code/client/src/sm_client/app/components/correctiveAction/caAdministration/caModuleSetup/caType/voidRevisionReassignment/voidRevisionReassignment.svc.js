// LINT_TAG 4E9D927B46BC48FB1CC80FB4C8BA984DE698192F033AEDFBB188424BF07B57AF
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