// LINT_TAG 3B19D885568A424878D1BB2CBF365D0C072701B6EBBC19069C81F79ADC6E7853
'use strict';

class commodityCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new commodityCodeListService( dataService );
    }
}

commodityCodeListService.factory.$inject = [ 'dataService' ];
export default commodityCodeListService;
