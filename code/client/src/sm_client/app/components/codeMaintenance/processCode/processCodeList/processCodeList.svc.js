// LINT_TAG D118C8EE75FFAAD94A408278005EBE825A3BDB569A162E4AA7B4FFA5CE45A446
'use strict';

class processCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new processCodeListService( dataService );
    }
}

processCodeListService.factory.$inject = [ 'dataService' ];
export default processCodeListService;