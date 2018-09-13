// LINT_TAG CAB25A10607A0C1EBD836B3E279CDC95DE0884C462F558842C134F99F4593128
'use strict';

class defectCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new defectCodeListService( dataService );
    }
}

defectCodeListService.factory.$inject = [ 'dataService' ];
export default defectCodeListService;