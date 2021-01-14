// LINT_TAG 8BF70137F31815399F99E6F2F649F2263BF78CF460EA864E1223399E18EAEEB1
'use strict';
import $log from 'hlog';

class RiClauseToCommonCritService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getClauseToCommonCritListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang.COMMON_CRITERIA_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   lang.DESCRIPTION,
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'critCodeOrder',
                "caption":   lang.DISPLAY_ORDER,
                "sortOrder": 'asc',
                "cssClass":  'readonly',
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToCertify',
                "caption":   lang.CERTIFIED,
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'warehouse',
                "caption":   lang.WAREHOUSE
            },
            {
                "alignment": 'center',
                "dataField": 'origBusinessUnit',
                "caption":   lang.ORIGINATING_BUSINESS_UNIT,
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'dateRevised',
                "caption":   lang.DATE_REVISED,
                "dataType":  'date',
                "format":    'M/d/yyyy',
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY,
                "cssClass":  'readonly'
            }
        ];
        return columns;
    }

    saveClauseToCommonCritData(request) {
        return this.dataService.riClauseToCommonCritSaveOrUpdate(request).then(result => result.data);
    }

    getRiClauseToCommonCritRelList(request) {
        return this.dataService.getRiClauseToCommonCritRelList(request).then(result => result.data);
    }

    static factory (dataService) {
        return new RiClauseToCommonCritService(dataService);
    }
}

RiClauseToCommonCritService.factory.$inject = [ 'dataService' ];
export default RiClauseToCommonCritService;

