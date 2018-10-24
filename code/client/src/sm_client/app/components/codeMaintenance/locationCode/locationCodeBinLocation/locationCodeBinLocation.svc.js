// LINT_TAG F65A04BA9B83B843D63C1F1115B2E249047A9F48A3D6AB6B07853F89FD90308F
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

			
