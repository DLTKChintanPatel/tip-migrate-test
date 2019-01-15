// LINT_TAG 6AA2F8C107650C3A60F0F2DDB1FCB0CD2301B498610155AE63B935A00C7180B1
'use strict';

class dmHeaderPageListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new dmHeaderPageListService( dataService );
    }
}

dmHeaderPageListService.factory.$inject = [ 'dataService' ];
export default dmHeaderPageListService;