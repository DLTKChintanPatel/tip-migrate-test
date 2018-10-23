// LINT_TAG CD6818935096050F3B1D85687870D5994F62396011EF73C79B4893F5DE31941E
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

			
