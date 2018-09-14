// LINT_TAG E3CD407BC13B0E5B0DD4D0D5546257CF0D5E71A7ED69FA7CB26EC00CC42F83F2
'use strict';

class causeCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new causeCodeFormViewService( dataService );
    }
}

causeCodeFormViewService.factory.$inject = [ 'dataService' ];
export default causeCodeFormViewService;