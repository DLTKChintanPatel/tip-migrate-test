// LINT_TAG 1788130320CE614A86FCC9E712D2F51CD5C32386818A8D4533121067CFCEC36A
'use strict';

class dmHeaderPageListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new dmHeaderPageListService( dataService );
    }
}

dmHeaderPageListService.factory.$inject = [ 'dataService' ];
export default dmHeaderPageListService;