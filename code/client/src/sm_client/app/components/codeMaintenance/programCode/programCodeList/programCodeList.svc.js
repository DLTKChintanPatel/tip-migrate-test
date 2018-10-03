// LINT_TAG E8D5C53AC1948857D97A7E9C96073E65F7E21492D4B062C01003E14464DDE8D4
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