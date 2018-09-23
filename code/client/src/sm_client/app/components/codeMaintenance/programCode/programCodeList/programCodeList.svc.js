// LINT_TAG 121BC131D44FAF0C2B71FA664F160FF95DD999A42FE68575C5BAC9F76A5FFC31
'use strict';

class programCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new programCodeListService( dataService );
    }
}

programCodeListService.factory.$inject = [ 'dataService' ];
export default programCodeListService;