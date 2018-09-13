// LINT_TAG A0F3433ACA55CD7EA87EC6826C91F2453F957BC36D250CDAFB3118F778DD202D
'use strict';

class correctiveActionCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new correctiveActionCodeListService( dataService );
    }
}

correctiveActionCodeListService.factory.$inject = [ 'dataService' ];
export default correctiveActionCodeListService;