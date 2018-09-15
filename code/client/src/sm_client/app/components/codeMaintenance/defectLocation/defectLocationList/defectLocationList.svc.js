// LINT_TAG 7BED7DD783678CB85A762B2EE8A9815F20F2C6ADEFE4FE863A39BA0D3F82E4B3
'use strict';

class defectLocationListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new defectLocationListService( dataService );
    }
}

defectLocationListService.factory.$inject = [ 'dataService' ];
export default defectLocationListService;