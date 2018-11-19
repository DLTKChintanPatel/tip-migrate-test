// LINT_TAG 40D604F64E2EE3D45C3925F14B365509EE914D475C8A1FC011EB0B0015B9D0C8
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
