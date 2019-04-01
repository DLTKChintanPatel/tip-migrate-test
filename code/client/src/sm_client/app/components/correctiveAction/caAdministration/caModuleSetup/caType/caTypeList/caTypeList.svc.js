// LINT_TAG BF0FC265CC90065B1839BA1A764F017AD87968230239BD2E6A27E4ABE0B3A4A1
'use strict';

class CaTypeListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getCaTypeCurrentList(params) {
        return this.dataService.getCaTypeCurrentList(params).then(result => result.data);
    }

    getCaTypeListCurrentGridColumns(lang) {
        let columns = [{
                alignment: 'center',
                dataField: 'type',
                caption: lang.CA_TYPE
            },
            {
                alignment: 'center',
                dataField: 'typeDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'typeOrder',
                caption: lang.DISPLAY_ORDER
            },
            {
                alignment: 'center',
                dataField: 'typeRev',
                caption: lang.REVISION
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'revDateText',
                dataType : 'date',
                caption: lang.DATE_REVISED
            },
            {
                alignment: 'center',
                dataField: 'wcaAssignmnt',
                caption: lang.WCA_ASSIGNMENT
            },
            {
                alignment: 'center',
                dataField: 'flwAssignmnt',
                caption: lang.FOLLOW_UP_ASSIGNMENT
            },
            {
                alignment: 'center',
                dataField: 'waitClsAssignmnt',
                caption: lang.WAITING_CLOSURE_ASSIGNMENT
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
        return new CaTypeListService(dataService);
    }
}

CaTypeListService.factory.$inject = ['dataService'];
export default CaTypeListService;