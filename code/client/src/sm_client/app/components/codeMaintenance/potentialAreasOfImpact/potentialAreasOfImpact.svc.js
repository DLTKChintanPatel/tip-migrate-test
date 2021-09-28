// LINT_TAG AF3B52BF77538627861DEED7AEB4B613F3806F768AB82CF4599AA70CE21E6A9C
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
