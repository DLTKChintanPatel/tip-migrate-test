// LINT_TAG 1C23C21EC0B2D9D2555530FB078C5FD681E19EDBE07ACCD68CD22E90C18C565B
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