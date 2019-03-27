// LINT_TAG 5B12365BE2245B048050AA9923519ECA6022603CADECD24FCB9DA6AB90B405CB
'use strict';

class AmTypeListService {
    constructor(dataService) {
        this.dataService = dataService;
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
                calculateCellValue: data => this.dataService.dateToFrmtDateDetailed(data.dateModified),
                dataType : 'date'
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

    static factory(dataService) {
        return new AmTypeListService(dataService);
    }
}

AmTypeListService.factory.$inject = ['dataService'];
export default AmTypeListService;