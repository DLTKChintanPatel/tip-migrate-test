// LINT_TAG ADA400358CBA1C757BE73A23D142A567980D1A3D2A622C8B6FB1E71DC1565412
'use strict';

class RIInitiationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new RIInitiationService(dataService);
    }

    getRiMaster(params) {
        return this.dataService.getRiMaster(params).then(result => result.data);
    }

    saveRiSubTierAssociation(params) {
        return this.dataService.saveRiSubTierAssociation(params).then(result => result.data);
    }
}

RIInitiationService.factory.$inject = [ 'dataService' ];
export default RIInitiationService;
