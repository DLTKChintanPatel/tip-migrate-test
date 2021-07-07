// LINT_TAG 6FC2A831E9FD8459598E1254DDCBCBF1F0A7261BA6C26B0BFAAB108A34E36137
'use strict';

class PotentialAreasOfImpactService {
    constructor (dataService) {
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

    getGridColumns(lang) {
        let self = this;
        let columns = [
            {
                alignment: 'center',
                dataField: 'potentialAreasOfImpactName',
                caption: lang.POTENTIAL_AREAS_OF_IMPACT_NAME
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
