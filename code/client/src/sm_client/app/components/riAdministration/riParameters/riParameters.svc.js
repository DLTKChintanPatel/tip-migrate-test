// LINT_TAG D781AB62973017A9639B893A7B76A044F6508606ACB95CC53ECACC37C82B9BB
'use strict';

class RiParametersService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getMemoText(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }

    getRiSetup(params) {
        return this.dataService.getRiSetup(params).then(result => result.data);
    }

    getRiSetupVersion(params) {
        return this.dataService.getRiSetupVersion(params).then(result => result.data);
    }

    createRevision(params) {
        return this.dataService.saveRiSetup(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new RiParametersService( dataService );
    }
}

RiParametersService.factory.$inject = [ 'dataService' ];
export default RiParametersService;