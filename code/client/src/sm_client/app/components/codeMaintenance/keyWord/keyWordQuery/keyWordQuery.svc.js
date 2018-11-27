// LINT_TAG CC4BDB13F9DCABA732B9644893B182DFDDDFD4BCCEB15A83348BBAC9B07E8C01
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