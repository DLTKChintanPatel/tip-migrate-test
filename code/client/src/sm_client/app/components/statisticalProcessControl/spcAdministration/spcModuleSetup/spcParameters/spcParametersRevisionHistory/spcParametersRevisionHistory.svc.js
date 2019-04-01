// LINT_TAG 9D7A4BB0DBA7779EE625ADE233DECD9AD68E13E923EC2AA6FBAAF3129C3273A7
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
