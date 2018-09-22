// LINT_TAG 8A8987792E9024FFBC27296BD90615E352074D1ED4A1D33FB8A79FEA7869EBD1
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