// LINT_TAG D30CD1EA08A56015E26E56BF78A667DE86E66B20D8E7A40AF03CEFA1EEA1F856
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