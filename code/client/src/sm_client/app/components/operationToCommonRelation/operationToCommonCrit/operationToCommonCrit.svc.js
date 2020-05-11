// LINT_TAG 3D5BF44DD8468A8CE6DD8EB316FCA8250B0A7CB1C23862B0D755746BCEC936E9
'use strict';
import $log from 'hlog';

class OperationToCommonCritService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getOperationToCommonCritListGridColumns(lang) {
        let columns = [
            {
                "alignment":     'center',
                "dataField":     'criteriaCode',
                "caption":       lang.COMMON_CRITERIA_CODE,
                "customizeText": (e) => e.value ? e.value.toUpperCase() : null,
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
                "visible":      false,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'revisedBy',
                "caption":      lang.REVISED_BY,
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
                "dataField":    'origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false
            }
        ];
        return columns;
    }

    saveOperationToCommonCritData(request) {
        return this.dataService.saveOrUpdateOperationToCommonCriteria(request).then(result => result.data);
    }

    getOperationToCommonCriteriaList(request) {
        return this.dataService.getOperationToCommonCriteriaList(request).then(result => result.data);
    }

    deleteOperationToCommonCriteria(request) {
        return this.dataService.deleteOperationToCommonCriteria(request).then(result => result.data);
    }

    static factory (dataService) {
        return new OperationToCommonCritService(dataService);
    }
}

OperationToCommonCritService.factory.$inject = [ 'dataService' ];
export default OperationToCommonCritService;

