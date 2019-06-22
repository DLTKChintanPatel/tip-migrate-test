// LINT_TAG 5C8BAB236029A5E930518E93C36483AA78935AFC9FA1702B9AAE307164B6339
'use strict';

class FindingCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getFindingCodeList(params) {
        return this.dataService.listFindingCodes(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new FindingCodeQueryService( dataService );
    }
}

FindingCodeQueryService.factory.$inject = [ 'dataService' ];
export default FindingCodeQueryService;