// LINT_TAG B8DECD682A5004A795289B38F005A7333BE14615F236D9D21F1FFFF27E0B233B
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
