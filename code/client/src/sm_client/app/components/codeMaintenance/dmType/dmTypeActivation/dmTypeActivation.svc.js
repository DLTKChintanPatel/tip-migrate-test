// LINT_TAG CE0DADF533F1CE883BAFE253FBEF5CB433F53A9A25717F6EF25DE9DFC92AB1E0
'use strict';

class dmTypeActivationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getDmProcessHeaderList( params ) {
        return this.dataService.getDmProcessHeaderList(params).then(result => result.data);
    }

    static factory(dataService) {
        return new dmTypeActivationService(dataService);
    }
}

dmTypeActivationService.factory.$inject = [ 'dataService' ];
export default dmTypeActivationService;