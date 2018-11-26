// LINT_TAG 632F2664F19B09E7B24730C3CD0E723E83398E21078531655E3B6CAEDDD4A33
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