// LINT_TAG 321E87AB3D1D59CB3330C44B454356F06F4FC270038B531F6ED24E07179AA552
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
