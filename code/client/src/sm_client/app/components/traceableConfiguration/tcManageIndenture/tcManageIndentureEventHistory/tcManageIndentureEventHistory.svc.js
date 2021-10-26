// LINT_TAG ACF971D7C429BBEA40C1182AFD62F8F95371D65FDED98815BF2747CB7C757E42
'use strict';

class tcManageIndentureEventHistoryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tcManageIndentureEventHistoryService( dataService );
    }
}

tcManageIndentureEventHistoryService.factory.$inject = [ 'dataService' ];
export default tcManageIndentureEventHistoryService;