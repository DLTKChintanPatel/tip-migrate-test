// LINT_TAG F324DE0941CA2B67D00295273A1B62B9AB34F3BF84A2C1A5964405062355012E
'use strict';

class ImSetupService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getImSetupRevisionList(params) {
        return this.dataService.getImSetupRevisionList(params).then(result => result.data);
    }

    saveImSetup(params) {
        return this.dataService.saveImSetup(params).then(result => result.data);
    }

    revisionHistoryGridColumns(lang) {
        let columns = [ {
            "alignment": 'center',
            "dataField": 'revision',
            "caption":   lang.REVISION
        },
        {
            "alignment": 'center',
            "dataField": 'revisionDate',
            "caption":   lang.DATE_REVISED,
            "dataType":  'date'
        },
        {
            "alignment": 'center',
            "dataField": 'revisedBy',
            "caption":   lang.REVISED_BY
        },
        {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang.BUSINESS_UNIT
        }
        ];
        return columns;
    }

    excludedLocationGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'locateCode',
                "caption":   lang.LOCATIONS
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new ImSetupService(dataService);
    }
}

ImSetupService.factory.$inject = [ 'dataService' ];
export default ImSetupService;
