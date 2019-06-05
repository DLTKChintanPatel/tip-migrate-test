// LINT_TAG F3DDE9229CF5EC5233C8A707D4B9F268095B5F62153E137078F2E4AFAB5D32A4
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
            "alignment":          'center',
            "dataField":          'revDate',
            "caption":            lang.DATE_REVISED,
            "calculateCellValue": data => self.dataService.dateToFrmtDateDetailed(data.revDate),
            "dataType":           'date'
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
