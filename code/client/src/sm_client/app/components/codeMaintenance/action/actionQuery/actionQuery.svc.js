// LINT_TAG 45862E19071FD45D7D77150C1B97B85D237270D6BCD95B0A8F427A3BEE276639
'use strict';

class ActionQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    listActionCodes(params) {
        return this.dataService.listActionCodes(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new ActionQueryService( dataService );
    }
}

ActionQueryService.factory.$inject = [ 'dataService' ];
export default ActionQueryService;
