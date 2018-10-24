// LINT_TAG C62DF0C05148A159899DA3489200AC7B15E0858D1299CFB15F3225C1DC00C0A5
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

			
