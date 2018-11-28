// LINT_TAG 3645C5F4B60F4AB4B00F407BEFBFC5A00BF17BF1DA52ECFB65F9790B7EFE4F7A
'use strict';
import $log from 'hlog';

class processToDefectRelationListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new processToDefectRelationListService(dataService);
    }
}

processToDefectRelationListService.factory.$inject = ['dataService'];
export default processToDefectRelationListService;