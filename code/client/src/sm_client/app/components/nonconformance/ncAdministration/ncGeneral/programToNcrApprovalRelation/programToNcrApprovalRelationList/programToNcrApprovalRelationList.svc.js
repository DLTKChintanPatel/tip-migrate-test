// LINT_TAG 11E007746A79CB99939B09318F4489E4D5EA0FFC8CCB156F19FDF5F9EC033798
'use strict';
import $log from 'hlog';

class programToNcrApprovalRelationListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new programToNcrApprovalRelationListService(dataService);
    }
}

programToNcrApprovalRelationListService.factory.$inject = ['dataService'];
export default programToNcrApprovalRelationListService;