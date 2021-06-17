// LINT_TAG 901E484772CD16AEF58A84551D68B9282168C695188EE6E8F656A2FD83DBDE1D
'use strict';

class PotentialAreasOfImpactFormViewService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new PotentialAreasOfImpactFormViewService(dataService);
    }
}

PotentialAreasOfImpactFormViewService.factory.$inject = [ 'dataService' ];

export default PotentialAreasOfImpactFormViewService;
