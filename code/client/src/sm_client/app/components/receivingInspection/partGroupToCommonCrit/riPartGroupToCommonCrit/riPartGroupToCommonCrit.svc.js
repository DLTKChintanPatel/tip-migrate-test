// LINT_TAG 2B7F7F1EDEBAA42CD538881B4FADCFC426CD803982C97F49C1DDB87E00F99792
'use strict';
import $log from 'hlog';

class RiPartGroupToCommonCritService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getPartGroupToCommonCritListGridColumns(lang) {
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
                "cssClass":  'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'critCodeOrder',
                "caption":      lang.DISPLAY_ORDER,
                "sortOrder":    'asc',
                "allowEditing": true,
                "datatype":     'number',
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
                "cssClass":  'readonly',
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
                "cssClass":  'readonly',
            },
            {
                "alignment": 'center',
                "dataField": 'dateRevised',
                "caption":   lang.DATE_REVISED,
                "dataType":  'date',
                "format":    'M/d/yyyy',
                "cssClass":  'readonly',
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY,
                "cssClass":  'readonly',
            }
        ];
        return columns;
    }

    saveRIPartGroupToCommonCritData(request) {
        return this.dataService.riPartGrpToCommonCritSaveOrUpdate(request).then(result => result.data);
    }

    getRIPartGroupToCommonCriteriaList(request) {
        return this.dataService.getRiPartGrpToCommonCritRelList(request).then(result => result.data);
    }

    static factory (dataService) {
        return new RiPartGroupToCommonCritService(dataService);
    }
}

RiPartGroupToCommonCritService.factory.$inject = [ 'dataService' ];
export default RiPartGroupToCommonCritService;

