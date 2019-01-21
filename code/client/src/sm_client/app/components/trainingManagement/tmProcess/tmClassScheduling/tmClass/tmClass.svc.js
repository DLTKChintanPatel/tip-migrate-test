// LINT_TAG F077FB56B63420592329160F27B19C76858ECFF6E8A4F2441186EBF627BD4703
'use strict';

class tmClassService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmClassService( dataService );
    }
}

tmClassService.factory.$inject = [ 'dataService' ];
export default tmClassService;
