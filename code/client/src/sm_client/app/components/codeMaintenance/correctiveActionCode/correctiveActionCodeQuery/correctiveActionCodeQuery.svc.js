// LINT_TAG A9C762F3BDC8BAB3DC92929A94C287C6E1E73F12235B0821FFF97D579015B9EA
'use strict';

class correctiveActionCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new correctiveActionCodeQueryService( dataService );
    }
}

correctiveActionCodeQueryService.factory.$inject = [ 'dataService' ];
export default correctiveActionCodeQueryService;