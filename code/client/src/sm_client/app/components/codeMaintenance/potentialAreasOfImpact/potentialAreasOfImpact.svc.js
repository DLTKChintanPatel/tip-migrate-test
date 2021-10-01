// LINT_TAG 51C97F14BF049A893DF56B4500FB4BEDD169400A21A0229FD7D8D3970EEDD1EB
'use strict';

class PotentialAreasOfImpactService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getRskTypePotentialAreasOfImpactList(params) {
        return this.dataService.getRskTypePotentialAreasOfImpactList(params).then(result => result.data);
    }

    updateSaveRskPotentialAreasOfImpactRecord(params) {
        return this.dataService.updateSaveRskPotentialAreasOfImpactRecord(params).then(result => result.data);
    }

    getGridColumns(lang) {
        let self = this;
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'potentialAreasOfImpactName',
                "caption":   lang.POTENTIAL_AREAS_OF_IMPACT_NAME
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new PotentialAreasOfImpactService(dataService);
    }
}

PotentialAreasOfImpactService.factory.$inject = [ 'dataService' ];

export default PotentialAreasOfImpactService;
