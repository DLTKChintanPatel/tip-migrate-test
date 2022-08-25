// LINT_TAG 5B7801EBDE152D1976630B924EDB528481BAC99A9D145204180A550D3F3889A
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
