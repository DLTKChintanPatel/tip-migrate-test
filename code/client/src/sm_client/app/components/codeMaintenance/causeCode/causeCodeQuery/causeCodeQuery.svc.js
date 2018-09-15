// LINT_TAG DB017EC3A66340483DC24253327F1575C23E3B4B78962C577B0F8961E98809A4
'use strict';

class causeCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new causeCodeQueryService( dataService );
    }
}

causeCodeQueryService.factory.$inject = [ 'dataService' ];
export default causeCodeQueryService;