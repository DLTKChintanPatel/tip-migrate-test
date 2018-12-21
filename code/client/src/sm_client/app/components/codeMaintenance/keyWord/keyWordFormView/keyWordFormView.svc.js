// LINT_TAG C68B76230227FEC52911B13BA25BDECF032A50EADE7F313F623562EC0FE87016
'use strict';

class KeywordFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveOrUpdateRecord(params) {
        return this.dataService.saveOrUpdateKeywordListForCodeMaintenance(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new KeywordFormViewService( dataService );
    }
}

KeywordFormViewService.factory.$inject = [ 'dataService' ];
export default KeywordFormViewService;
