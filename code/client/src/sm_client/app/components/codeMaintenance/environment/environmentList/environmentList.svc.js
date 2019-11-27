// LINT_TAG 6B5310E5A726A9846DC34F8571B0E1A9F6A9600934EC6DB81246FD63DCA2B2C0
'use strict';

class EnvironmentListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'environment',
                "caption":   lang.ENVIRONMENT
            },
            {
                "alignment": 'center',
                "dataField": 'environmentDesc',
                "caption":   lang.DESCRIPTION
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
        return new EnvironmentListService(dataService);
    }
}

EnvironmentListService.factory.$inject = [ 'dataService' ];
export default EnvironmentListService;
