// LINT_TAG 886EAD7DCF5B153868C4D72F02ED6A1BFBCD7B98DE7A7F559E8BDF0C87775DFE
'use strict';

class partGroupQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new partGroupQueryService( dataService );
    }
}

partGroupQueryService.factory.$inject = [ 'dataService' ];
export default partGroupQueryService;
