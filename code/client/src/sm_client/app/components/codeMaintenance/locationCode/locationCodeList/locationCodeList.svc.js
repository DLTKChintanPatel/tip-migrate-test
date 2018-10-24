// LINT_TAG 81D7B61A5E8830AC28F08095273A5E5194EF497321BC47672CF9F6F485EF9715
'use strict';

class locationCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new locationCodeListService( dataService );
    }
}

locationCodeListService.factory.$inject = [ 'dataService' ];
export default locationCodeListService;
