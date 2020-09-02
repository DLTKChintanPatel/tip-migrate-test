// LINT_TAG 1BEBDE69D343DEE6D03D0C9CAC2C813D6463EFC159BCA78E7E7F6D02EF066CFB
'use strict';

class AmTypeListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getAmTypeListCurrentGridColumns(lang) {
        let self = this;
        let columns = [ {
            "alignment": 'center',
            "dataField": 'auditTypeCode',
            "caption":   lang.AM_TYPE
        },
        {
            "alignment": 'center',
            "dataField": 'typeDesc',
            "caption":   lang.DESCRIPTION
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
            "dataField": 'revDate',
            "caption":   lang.DATE_REVISED,
            // "calculateCellValue": data => self.dataService.dateToFrmtDate(data.revDate),
            "dataType":  'date'
        },
        {
            "alignment": 'center',
            "dataField": 'typeAdmin',
            "caption":   lang.ADMINISTRATOR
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
        return new AmTypeListService(dataService);
    }
}

AmTypeListService.factory.$inject = [ 'dataService' ];
export default AmTypeListService;
