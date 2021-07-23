// LINT_TAG F47AE450F58559697E81F62375B1982AC95DC052A734B34E3465C66A45D952B8
'use strict';

class RskTypeRelPotenialAreasOfImpactService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getRskTypePotentialAreasOfImpactList(params) {
        return this.dataService.getRskTypePotentialAreasOfImpactList(params).then(result => result.data);
    }

    updateSaveRskTypePotentialAreasOfImpactRecord(params) {
        return this.dataService.updateSaveRskTypePotentialAreasOfImpactRecord(params).then(result => result.data);
    }

    deleteRskTypePotentialAreasOfImpactRecord(params) {
        return this.dataService.deleteRskTypePotentialAreasOfImpactRecord(params).then(result => result.data);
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
                "alignment":      'center',
                "dataField":      'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":       'readonly'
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