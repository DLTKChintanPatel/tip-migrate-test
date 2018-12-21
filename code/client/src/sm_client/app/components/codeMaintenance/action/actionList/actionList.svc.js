// LINT_TAG 68B24D97C66743E122C167DB39C96DC3DC743C697672EE35074CD00FFE06AC0B
'use strict';

class ActionListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'actionCode',
                caption: lang.ACTION_CODE
            },
            {
                alignment: 'center',
                dataField: 'actionCodeDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'isReplacementAction',
                caption: lang.REPLACEMENT_ACTION,
                dataType: 'boolean',
                calculateCellValue: (data) => data.isReplacementAction === 'T'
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
        return new ActionListService(dataService);
    }
}

ActionListService.factory.$inject = ['dataService'];
export default ActionListService;
