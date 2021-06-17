// LINT_TAG 6FC2A831E9FD8459598E1254DDCBCBF1F0A7261BA6C26B0BFAAB108A34E36137
'use strict';

class PotentialAreasOfImpactService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    saveUpdateGCategory(params) {
        return this.dataService.saveUpdateGCategory(params).then(result => result.data);
    }

    static factory(dataService) {
        return new PotentialAreasOfImpactService(dataService);
    }
}

PotentialAreasOfImpactService.factory.$inject = [ 'dataService' ];

export default PotentialAreasOfImpactService;
