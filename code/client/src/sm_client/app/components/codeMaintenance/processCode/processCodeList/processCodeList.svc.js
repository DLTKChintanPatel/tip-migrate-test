// LINT_TAG 926496DF64A2B6E59DF2D2EAB29046E4D26E48F3A81C45272DD04B7DDA0D61FC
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