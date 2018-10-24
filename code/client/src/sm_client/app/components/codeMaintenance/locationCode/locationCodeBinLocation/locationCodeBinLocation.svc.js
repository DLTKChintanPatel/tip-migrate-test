// LINT_TAG 57C22D615F8046CAF616AD4409F0E75F98FDFB74A5BF3BF465C0A954EB8D15AE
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

			
