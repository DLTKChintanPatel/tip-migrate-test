// LINT_TAG CD8AE0502AC1C8FA60172A7FD515B450135525EA059B2694C788C223F1C0DA89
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
                "alignment":    'center',
                "dataField":    'critDesc',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'critCodeOrder',
                "caption":      lang.DISPLAY_ORDER,
                "sortOrder":    'asc',
                "allowEditing": false,
                "visible":      false
            },
            {
                "alignment":    'center',
                "dataField":    'appliesToCertify',
                "caption":      lang.CERTIFIED,
                "allowEditing": false
            },
            {
                "alignment": 'center',
                "dataField": 'warehouse',
                "caption":   lang.WAREHOUSE
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'dateRevised',
                "caption":      lang.DATE_REVISED,
                "dataType":     'date',
                "format":       'M/d/yyyy',
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'revisedBy',
                "caption":      lang.REVISED_BY,
                "allowEditing": false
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

