// LINT_TAG A358A529804DAA500B3E89EA3A058AEBC9AB3670DF3CAD3CA80271AEAC124AE9
'use strict';

class programCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new programCodeListService( dataService );
    }
}

programCodeListService.factory.$inject = [ 'dataService' ];
export default programCodeListService;