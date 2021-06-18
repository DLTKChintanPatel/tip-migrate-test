// LINT_TAG 9368D649331EBF8F182D6BEEE413AD3663C461ECB60EC89717E18ACC2B969577
'use strict';

class RskIdentificationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new RskIdentificationService( dataService );
    }
}

RskIdentificationService.factory.$inject = [ 'dataService' ];
export default RskIdentificationService;
