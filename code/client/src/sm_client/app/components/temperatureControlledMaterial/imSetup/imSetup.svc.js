// LINT_TAG 91035F84E50CF396052CD73740A0DD41E58725DA4CC271B988CC8B759AC176F6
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
        let columns = [{
                alignment: 'center',
                dataField: 'revision',
                caption: lang.REVISION
            },
            {
                alignment: 'center',
                dataField: 'revisionDate',
                caption: lang.DATE_REVISED,
                dataType: 'date'
            },
            {
                alignment: 'center',
                dataField: 'revisedBy',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new ImSetupService(dataService);
    }
}

ImSetupService.factory.$inject = ['dataService'];
export default ImSetupService;
