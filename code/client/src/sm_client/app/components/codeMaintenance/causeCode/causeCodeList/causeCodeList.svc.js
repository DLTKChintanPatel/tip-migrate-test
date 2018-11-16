// LINT_TAG 504ADE71516816184C4E9D83E8FD69BEA1E182AC2EFDD16071C4FFB8E8D0E871
'use strict';

class causeCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new causeCodeListService( dataService );
    }
}

causeCodeListService.factory.$inject = [ 'dataService' ];
export default causeCodeListService;