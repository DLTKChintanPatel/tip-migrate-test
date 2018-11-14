// LINT_TAG C82E3BAC11AF13B63684C42FDD3E434FA2980537C4BD733C5088695B396CE307
'use strict';

class RevisionHistoryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'risetupSn',
                caption: lang.REVISION
            },
            {
                alignment: 'center',
                dataField: 'revisionDate',
                caption: lang.DATE_REVISED
            },
            {
                alignment: 'center',
                dataField: 'revisedBy',
                caption: lang.REVISED_BY
            }
        ];
        return columns;
    }
    
    getRevisionHistory(params) {
        // return this.dataService.getRevisionHistory(params).then(result => result.data);
    }

    static factory(dataService) {
        return new RevisionHistoryService(dataService);
    }
}

RevisionHistoryService.factory.$inject = ['dataService'];
export default RevisionHistoryService;
