// LINT_TAG 949F2DCFCF35561CC04EDA38EA6345E9A7864A27DD8E6B4F7A115FA81ED51174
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

