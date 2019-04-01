// LINT_TAG DB5325527B5AF7631CBF500B7AD8A418F13C37D5BFD0F886E3D998BCCE60DBE1
'use strict';

class SpcParametersRevisionHistoryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    listSpcSetups(params) {
        return this.dataService.listSpcSetups(params).then(result => result.data);
    }

    getListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'spcsetupSn',
                caption: lang.REVISION
            },
            {
                alignment: 'center',
                dataField: 'revisionDate',
                dataType : 'date',
                caption: lang.DATE_REVISED
            },
            {
                alignment: 'center',
                dataField: 'revisedBy',
                caption: lang.REVISED_BY
            }
        ]
        return columns;
    }

    static factory(dataService) {
        return new SpcParametersRevisionHistoryService(dataService);
    }
}

SpcParametersRevisionHistoryService.factory.$inject = ['dataService'];
export default SpcParametersRevisionHistoryService;
