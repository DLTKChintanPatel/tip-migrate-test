// LINT_TAG CBFC847DDF1A5C1F2C67B91BAAFECC59FC1F1B53D501CBC11EC398FCF5F0EC04
'use strict';

class KeywordService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    deleteOrReactivateKeywordRecord(params) {
        return this.dataService.saveOrUpdateKeywordListForCodeMaintenance(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new KeywordService( dataService );
    }
}

KeywordService.factory.$inject = [ 'dataService' ];
export default KeywordService;