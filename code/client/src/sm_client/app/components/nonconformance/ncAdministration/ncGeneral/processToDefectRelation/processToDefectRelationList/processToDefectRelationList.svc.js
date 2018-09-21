// LINT_TAG D1CE023EBF13F77386AEDC3DE7D42971F55F792EE6B3777BFFF4CFDC876EAF95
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