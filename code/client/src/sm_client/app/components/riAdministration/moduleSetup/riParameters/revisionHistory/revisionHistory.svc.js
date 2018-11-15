// LINT_TAG D2057D23AC74F59ADA91B10E2E753DBD4144D75F4696B26D525E0F1BE8F403B1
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
