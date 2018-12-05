// LINT_TAG 51DF8D2032B34679A13E724B1120BB2793EE1C4DFBA0BA289965D9A93EFF023E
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
