// LINT_TAG 6F700A708176412D102C50A736923D397198BF4DD4CCA13BAE6C0D19A1AC70A0
'use strict';

class classSchedulingQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new classSchedulingQueryService( dataService );
    }
}

classSchedulingQueryService.factory.$inject = [ 'dataService' ];
export default classSchedulingQueryService;
