// LINT_TAG F47AE450F58559697E81F62375B1982AC95DC052A734B34E3465C66A45D952B8
'use strict';

class RskTypeRelPotenialAreasOfImpactService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getRskTypePotenialAreasOfImpactList(params) {
        return this.dataService.getRskTypeCauseCdRelList(params).then(result => result.data);
    }

    updateSaveRskTypePotenialAreasOfImpactRelRecord(params) {
        return this.dataService.updateSaveRskTypeCauseCdRelRecord(params).then(result => result.data);
    }

    deleteRskTypePotenialAreasOfImpactRelRecord(params) {
        return this.dataService.deleteRskTypeCauseCdRelRecord(params).then(result => result.data);
    }

    getGridColumns(lang) {
        let self = this;
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'potentialAreasOfImpact',
                "caption":   lang.POTENTIAL_AREAS_OF_IMPACT
            }

        ];
        return columns;
    }

    static factory(dataService) {
        return new RskTypeRelPotenialAreasOfImpactService(dataService);
    }
}

RskTypeRelPotenialAreasOfImpactService.factory.$inject = [ 'dataService' ];
export default RskTypeRelPotenialAreasOfImpactService;