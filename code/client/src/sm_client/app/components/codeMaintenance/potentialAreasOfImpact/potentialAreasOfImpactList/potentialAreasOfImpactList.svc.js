// LINT_TAG AF896529C0FC1066404BCBF9CD09D6026E0416A26061B0A8C6680E754157B66A
'use strict';

class PotentialAreasOfImpactListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'potentialAreasOfImpact',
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
