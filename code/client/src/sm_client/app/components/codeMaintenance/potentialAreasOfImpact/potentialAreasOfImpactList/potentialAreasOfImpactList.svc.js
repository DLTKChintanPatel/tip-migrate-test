// LINT_TAG 4CE38A101939B6797480C2575975E25A9AB5EA52D6E7DDDD42E99104B4D56741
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
