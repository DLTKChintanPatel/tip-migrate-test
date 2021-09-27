// LINT_TAG D90E0E64D5374B73B26FEE2E5C16B1694A6D6D21C449FDAC98B88384760057B1
'use strict';

class PotentialAreasOfImpactService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getRskTypePotentialAreasOfImpactList(params) {
        return this.dataService.getRskTypePotentialAreasOfImpactList(params).then(result => result.data);
    }

    updateSaveRskPotentialAreasOfImpactRecord(params) {
        return this.dataService.updateSaveTypePotentialAreasOfImpactRecord(params).then(result => result.data);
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
