// LINT_TAG 50FFAD92B9E536A5CB603C854595A16965DDB078E3478D9F40163D03D27B5241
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