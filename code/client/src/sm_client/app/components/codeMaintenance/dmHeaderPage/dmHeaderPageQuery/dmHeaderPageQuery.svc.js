// LINT_TAG 3EF4B27D9E3257FAA6D7136857D07D1A7A4C2B83211ED37AFFAD9DCAD5B7A11A
'use strict';

class dmHeaderPageQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new dmHeaderPageQueryService( dataService );
    }
}

dmHeaderPageQueryService.factory.$inject = [ 'dataService' ];
export default dmHeaderPageQueryService;