// LINT_TAG 799AC13CE8597E39C8E1B4476FDFAF11A1B1F56FEC6B23A4E0C87814C91A8327
'use strict';

class standardDispositionListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new standardDispositionListService( dataService );
    }
}

standardDispositionListService.factory.$inject = [ 'dataService' ];
export default standardDispositionListService;