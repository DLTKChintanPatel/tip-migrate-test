// LINT_TAG 5E53DC72757135F04717C0AFC7F8703CEA92EC61DCE1743DF1B944A0194FEAB7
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