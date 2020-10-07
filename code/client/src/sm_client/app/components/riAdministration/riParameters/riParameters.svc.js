// LINT_TAG F4C6FBDB3F43A4464E6006747511448E37AB22628A188B2057D105449B9481C3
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

    getRiPwAdmin(params) {
        return this.dataService.getRiPwAdmin(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new RiParametersService( dataService );
    }
}

RiParametersService.factory.$inject = [ 'dataService' ];
export default RiParametersService;