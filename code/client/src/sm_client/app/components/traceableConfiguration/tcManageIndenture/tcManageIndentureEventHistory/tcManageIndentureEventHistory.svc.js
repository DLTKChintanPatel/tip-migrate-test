// LINT_TAG 6DD44247016E530B53847A023C0D7787926991277353F428C83EA303563A2AE6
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