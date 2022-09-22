// LINT_TAG 89594AD4F95327F4BA6C444922E16B592DA43EE56107A1012855E291E28AD622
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
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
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