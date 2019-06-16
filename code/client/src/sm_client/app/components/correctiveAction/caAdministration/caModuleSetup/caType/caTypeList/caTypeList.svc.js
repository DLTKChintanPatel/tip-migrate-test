// LINT_TAG F3287743A3562C4B0D5D3B6D2A3EF76297A72EA7FA1EA11338D666C3BDD173C2
'use strict';

class CaTypeListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getCaTypeCurrentList(params) {
        return this.dataService.getCaTypeCurrentList(params).then(result => result.data);
    }

    getCaTypeListCurrentGridColumns(lang) {
        let columns = [ {
            "alignment": 'center',
            "dataField": 'type',
            "caption":   lang.CA_TYPE
        },
        {
            "alignment": 'center',
            "dataField": 'typeDesc',
            "caption":   lang.DESCRIPTION
        },
        {
            "alignment": 'center',
            "dataField": 'typeOrder',
            "caption":   lang.DISPLAY_ORDER
        },
        {
            "alignment": 'center',
            "dataField": 'typeRev',
            "caption":   lang.REVISION
        },
        {
            "alignment": 'center',
            "dataField": 'whoModified',
            "caption":   lang.REVISED_BY
        },
        {
            "alignment": 'center',
            "dataField": 'revDateText',
            "dataType":  'string',
            "caption":   lang.DATE_REVISED
        },
        {
            "alignment": 'center',
            "dataField": 'wcaAssignmnt',
            "caption":   lang.WCA_ASSIGNMENT
        },
        {
            "alignment": 'center',
            "dataField": 'flwAssignmnt',
            "caption":   lang.FOLLOW_UP_ASSIGNMENT
        },
        {
            "alignment": 'center',
            "dataField": 'waitClsAssignmnt',
            "caption":   lang.WAITING_CLOSURE_ASSIGNMENT
        },
        {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang.BUSINESS_UNIT
        }
        ];
        return columns;
    }

    static factory(dataService) {
        return new CaTypeListService(dataService);
    }
}

CaTypeListService.factory.$inject = [ 'dataService' ];
export default CaTypeListService;