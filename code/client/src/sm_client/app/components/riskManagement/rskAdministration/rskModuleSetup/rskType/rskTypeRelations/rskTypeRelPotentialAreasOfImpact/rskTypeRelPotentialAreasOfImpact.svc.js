// LINT_TAG 94F9DAB71B26AC7469D8AAC0EC64651217ADB4362670BCB4C88E29E6809B13A8
'use strict';

class RskTypeRelPotentialAreasOfImpactService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getPotentialAreasOfImpactList(params) {
        return this.dataService.getPotentialAreasOfImpactList(params).then(result => result.data);
    }

    getRskTypePotentialAreasOfImpactList(params) {
        return this.dataService.getRskTypePotentialAreasOfImpactList(params).then(result => result.data);
    }

    updateSaveRskTypePotAreaOfImpactRecord(params) {
        return this.dataService.updateSaveRskTypePotAreaOfImpactRecord(params).then(result => result.data);
    }

    deleteRskTypePotAreaOfImpactRecord(params) {
        return this.dataService.deleteRskTypePotAreaOfImpactRecord(params).then(result => result.data);
    }

    getGridColumns(lang, rskTypeAreaOfImpactData) {
        let self = this;
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'potentialAreasOfImpactName',
                "caption":   lang.POTENTIAL_AREAS_OF_IMPACT_NAME,
                "lookup":    {
                    "dataSource": rskTypeAreaOfImpactData
                }
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new RskTypeRelPotentialAreasOfImpactService(dataService);
    }
}

RskTypeRelPotentialAreasOfImpactService.factory.$inject = [ 'dataService' ];
export default RskTypeRelPotentialAreasOfImpactService;