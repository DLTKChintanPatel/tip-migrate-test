// LINT_TAG 147BF0D074E1B955EC4C0ECC185619A0737BC4B0426D4F58BEB68023E5F0F2E2
'use strict';

class KeywordQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getKeywordList(params) {
        return this.dataService.getKeywordListForCodeMaintenance(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new KeywordQueryService( dataService );
    }
}

KeywordQueryService.factory.$inject = [ 'dataService' ];
export default KeywordQueryService;