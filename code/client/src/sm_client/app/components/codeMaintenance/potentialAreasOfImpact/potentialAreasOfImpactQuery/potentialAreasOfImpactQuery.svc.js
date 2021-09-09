// LINT_TAG 595AEF462A8E0A5822B388C677A3D01641E63FDC0EDB363D7AE7D05231874A99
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
