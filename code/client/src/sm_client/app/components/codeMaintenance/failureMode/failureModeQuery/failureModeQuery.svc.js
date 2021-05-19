// LINT_TAG B878F6F40CCEEC0E708D7B133C8AA63E847D8308DD061871BB70F50BCECEC31
'use strict';

class failureModeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new failureModeQueryService( dataService );
    }
}

failureModeQueryService.factory.$inject = [ 'dataService' ];
export default failureModeQueryService;