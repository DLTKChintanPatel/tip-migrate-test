// LINT_TAG 83048E4419584FBF7EA4CBB277A2DCB80B988A9FD7C1275C66E447775541D9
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