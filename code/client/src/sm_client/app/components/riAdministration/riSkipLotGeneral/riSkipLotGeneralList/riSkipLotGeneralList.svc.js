// LINT_TAG 99C68F4F1819199277F120B9309C06CB03E5AC02600762A70CF7079E1B13E001
'use strict';

class RiSkipLotGeneralListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'partGroup',
                caption: lang.PART_GROUP
            },
            {
                alignment: 'center',
                dataField: 'skipFrequency',
                caption: lang.SKIP_FREQUENCY
            },
            {
                alignment: 'center',
                dataField: 'overrideDays',
                caption: lang.OVERRIDE_DAYS
            },
            {
                alignment: 'center',
                dataField: 'qualLotsReq',
                caption: lang.QUALIFYING_LOTS_REQUESTED
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }
        ]
        return columns;
    }

    static factory(dataService) {
        return new RiSkipLotGeneralListService(dataService);
    }
}

RiSkipLotGeneralListService.factory.$inject = ['dataService'];
export default RiSkipLotGeneralListService;
