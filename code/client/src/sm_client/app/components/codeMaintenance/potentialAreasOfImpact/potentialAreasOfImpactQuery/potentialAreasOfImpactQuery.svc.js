// LINT_TAG 5557B419FD623354A8C9EF98564404C01D7D4AD6D5195AD6E2E2E5CA780E957B
'use strict';

class PotentialAreasOfImpactQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getPotentialAreasOfImpactList(params) {
        return this.dataService.getPotentialAreasOfImpactList(params).then(result => result.data);
    }

    updateSaveRskPotentialAreasOfImpactRecord(params) {
        return this.dataService.updateSaveRskPotentialAreasOfImpactRecord(params).then(result => result.data);
    }

    static factory(dataService) {
        return new PotentialAreasOfImpactQueryService(dataService);
    }
}

PotentialAreasOfImpactQueryService.factory.$inject = [ 'dataService' ];

export default PotentialAreasOfImpactQueryService;
