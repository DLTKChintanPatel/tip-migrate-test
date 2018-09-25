// LINT_TAG FE91BA5C6427965688B6AEE71402584C6733BB4D4ECC9C27E41B307E08FE29BE
'use strict';
import $log from 'hlog';

class factoryToDefectRelationListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new factoryToDefectRelationListService(dataService);
    }
}

factoryToDefectRelationListService.factory.$inject = ['dataService'];
export default factoryToDefectRelationListService;