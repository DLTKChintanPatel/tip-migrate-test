// LINT_TAG 14FD16625A212C7E27BB6F738664FED5A93217E15F2C37D7B3343C9E847E9C63
'use strict';

class WorkShiftListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [ {
            "alignment": 'center',
            "dataField": 'workShift',
            "caption":   lang.WORK_SHIFT
        },
        {
            "alignment": 'center',
            "dataField": 'workShiftDesc',
            "caption":   lang.DESCRIPTION
        },
        {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang.BUSINESS_UNIT
        },
        {
            "alignment": 'center',
            "dataField": 'revisedBy',
            "caption":   lang.REVISED_BY
        },
        {
            "alignment": 'center',
            "dataType":  'date',
            "dataField": 'dateRevised',
            "format":    'MM/dd/yyyy HH:mm:ss',
            "caption":   lang.DATE_REVISED
        }
        ];
        return columns;
    }

    static factory(dataService) {
        return new WorkShiftListService(dataService);
    }
}

WorkShiftListService.factory.$inject = [ 'dataService' ];
export default WorkShiftListService;
