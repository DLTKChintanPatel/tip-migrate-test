// LINT_TAG CBBBD2D89A78D796E7259089AFA333EFC25E25E48FB670D8232FB1A4B826D870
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
