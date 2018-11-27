// LINT_TAG F62675C63147C01B2F769E4589D46D4D0A550C9C6E7E846CC7246E587E16E2C0
'use strict';
import $log from 'hlog';

class contractToLocationRelationQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new contractToLocationRelationQueryService(dataService);
    }
}

contractToLocationRelationQueryService.factory.$inject = ['dataService'];
export default contractToLocationRelationQueryService;