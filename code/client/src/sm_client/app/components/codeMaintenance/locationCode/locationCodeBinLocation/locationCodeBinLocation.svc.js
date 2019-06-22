// LINT_TAG EAEFEE8EEB3F60026B3007991614F8EF4276BDD3DA4F3164F28BFF55E3EC6FE1
'use strict';
import $log from 'hlog';

class LocationCodeBinLocationService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new LocationCodeBinLocationService(dataService);
    }
}

LocationCodeBinLocationService.factory.$inject = ['dataService'];
export default LocationCodeBinLocationService;

			
