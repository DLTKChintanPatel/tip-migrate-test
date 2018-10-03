// LINT_TAG F297F1EDFA1B1A6B7E4E5B0670749962D090FA6EFAC9A488A239A6C82FA746AC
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