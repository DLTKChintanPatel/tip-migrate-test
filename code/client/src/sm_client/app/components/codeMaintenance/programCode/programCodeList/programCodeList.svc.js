// LINT_TAG EBAA74FD46FECB0A987E18D21509CFD4E04AB4F8263D1E30D5BD85E3988994A6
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