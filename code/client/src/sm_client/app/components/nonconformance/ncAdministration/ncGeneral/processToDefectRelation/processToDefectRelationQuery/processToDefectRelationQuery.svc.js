// LINT_TAG 27DF5CC85B4895E7E5DF482744E8AB0352E133B16EBD00512E1F0668A9533407
'use strict';
import $log from 'hlog';

class processToDefectRelationQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new processToDefectRelationQueryService(dataService);
    }
}

processToDefectRelationQueryService.factory.$inject = ['dataService'];
export default processToDefectRelationQueryService;