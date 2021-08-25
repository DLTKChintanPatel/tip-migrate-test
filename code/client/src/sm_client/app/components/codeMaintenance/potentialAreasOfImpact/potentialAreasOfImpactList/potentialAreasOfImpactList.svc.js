// LINT_TAG 3CBEB93C897EA788786A15A5550FA0FA67DEA20CB5165D08BCE1D35DE0F8A80A
'use strict';

class PotentialAreasOfImpactListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'potAreaOfImpactName',
                "caption":   lang.POTENTIAL_AREAS_OF_IMPACT
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   lang.DATE_REVISED
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new PotentialAreasOfImpactListService(dataService);
    }
}

PotentialAreasOfImpactListService.factory.$inject = [ 'dataService' ];

export default PotentialAreasOfImpactListService;
