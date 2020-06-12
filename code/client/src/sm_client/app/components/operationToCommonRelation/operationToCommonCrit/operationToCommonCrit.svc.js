// LINT_TAG F7DAAF193C62A98306320E5553F3A4BC2AFF6220920325CFEBE02AD5BE236DB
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
                "alignment": 'center',
                "dataField": 'warehouse',
                "caption":   lang.WAREHOUSE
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

