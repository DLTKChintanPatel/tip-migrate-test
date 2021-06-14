// LINT_TAG 5EB3F55947B7755830D918F9096E9D7580C0419346B0BE7007468DE26DD16E85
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
                alignment: 'center',
                dataField: 'potentialAreasOfImpact',
                caption: lang.POTENTIAL_AREAS_OF_IMPACT
            }

        ]
        return columns;
    }

    static factory(dataService) {
        return new RskTypeRelPotenialAreasOfImpactService(dataService);
    }
}

RskTypeRelPotenialAreasOfImpactService.factory.$inject = ['dataService'];
export default RskTypeRelPotenialAreasOfImpactService;