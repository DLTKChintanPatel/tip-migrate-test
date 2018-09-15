// LINT_TAG 9BE8EF72D30528CF4BBE41CE090F091B66C7BB15B58FF2A8A699CC5F45B803BF
'use strict';

class dispositionCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new dispositionCodeQueryService( dataService );
    }
}

dispositionCodeQueryService.factory.$inject = [ 'dataService' ];
export default dispositionCodeQueryService;