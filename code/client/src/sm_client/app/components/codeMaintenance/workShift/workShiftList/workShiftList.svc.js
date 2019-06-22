// LINT_TAG 86FF96062325DCCA52CBB3AD4A3B4F116A65821D9848A42DA81330CF89A0AE67
'use strict';

class WorkShiftListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [{
                alignment: 'center',
                dataField: 'workShift',
                caption: lang.WORK_SHIFT
            },
            {
                alignment: 'center',
                dataField: 'workShiftDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
        ]
        return columns;
    }

    static factory(dataService) {
        return new WorkShiftListService(dataService);
    }
}

WorkShiftListService.factory.$inject = ['dataService'];
export default WorkShiftListService;
