// LINT_TAG AB121890B77BA05679A38C97324ADAC6C42297602B310A02E7ED2A7563DB59CA
'use strict';

class PotentialAreasOfImpactQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getPotentialAreasOfImpactList(params) {
        return this.dataService.getPotentialAreasOfImpactList(params).then(result => result.data);
    }

    updateSaveRskTypePotentialAreasOfImpactRecord(params) {
        return this.dataService.updateSaveRskTypePotentialAreasOfImpactRecord(params).then(result => result.data);
    }

    static factory(dataService) {
        return new PotentialAreasOfImpactQueryService(dataService);
    }
}

PotentialAreasOfImpactQueryService.factory.$inject = [ 'dataService' ];

export default PotentialAreasOfImpactQueryService;
