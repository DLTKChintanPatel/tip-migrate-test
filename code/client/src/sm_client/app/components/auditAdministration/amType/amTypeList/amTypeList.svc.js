// LINT_TAG 7FE967E5FDDE7B44F3C8B9F24C09763C608AB9A222FDC314A0533B6559CB4013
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

    static factory(dataService) {
        return new AmTypeListService(dataService);
    }
}

AmTypeListService.factory.$inject = ['dataService'];
export default AmTypeListService;