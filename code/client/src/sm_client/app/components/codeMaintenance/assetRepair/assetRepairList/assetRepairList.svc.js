// LINT_TAG 55E4FB13F6DF5415BBA4247F73243E321AD32FF67423B568CCA328ED6BA9D5CF
'use strict';

class assetRepairListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new assetRepairListService( dataService );
    }
}

assetRepairListService.factory.$inject = [ 'dataService' ];
export default assetRepairListService;
