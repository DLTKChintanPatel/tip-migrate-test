// LINT_TAG A281A746137DBDFCC4D21008DBCB7D494E40CC28887786EE5F4F176BAF470528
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
                "customizeText": (e) => e.value ? e.value.toUpperCase() : null
            },
            {
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   lang.DESCRIPTION,
                "cssClass":  'readonly'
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
                "dataField":    'warehouse',
                "allowEditing": true,
                "caption":      lang.WAREHOUSE
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY,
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
                "dataField": 'originatingBusinessUnit',
                "caption":   lang.ORIGINATING_BUSINESS_UNIT,
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
                "cssClass":  'readonly'
            }
        ];
        return columns;
    }

    saveOperationToCommonCritData(request) {
        return this.dataService.saveOrUpdateOperationToCommonCriteria(request).then(result => result.data);
    }

    saveMultipleOperationToCommonCriteria(request) {
        return this.dataService.saveMultipleOperationToCommonCriteria(request).then(result => result.data);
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

