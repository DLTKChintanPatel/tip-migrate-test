// LINT_TAG F825929607F338104512A06EE15B942C28BB77A77E430D4A5534C77254294061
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
