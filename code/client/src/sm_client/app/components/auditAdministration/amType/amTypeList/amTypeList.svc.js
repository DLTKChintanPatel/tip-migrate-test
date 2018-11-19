// LINT_TAG A12A3D4D5448BE4870D0BCCD7076F4F3EE90314CD704DECE6E6BC0CC852C2B41
'use strict';

class AmTypeListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getAmTypeCurrentList(params) {
        return this.dataService.getAuditTypeList(params).then(result => result.data);
    }

    getAmTypeListCurrentGridColumns(lang) {
        let columns = [{
                alignment: 'center',
                dataField: 'auditTypeCode',
                caption: lang.AM_TYPE
            },
            {
                alignment: 'center',
                dataField: 'typeDesc',
                caption: lang.DESCRIPTION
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
                dataField: 'revDate',
                caption: lang.DATE_REVISED,
                calculateCellValue: data => this.dataService.dateToFrmtDateDetailed(data.dateModified)
            },
            {
                alignment: 'center',
                dataField: 'typeAdmin',
                caption: lang.ADMINISTRATOR
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }
        ]
        return columns;
    }

    getAuditTypeHistory(params) {
        return this.dataService.getAuditTypeHistory(params).then(result => result.data);
    }

    static factory(dataService) {
        return new AmTypeListService(dataService);
    }
}

AmTypeListService.factory.$inject = ['dataService'];
export default AmTypeListService;