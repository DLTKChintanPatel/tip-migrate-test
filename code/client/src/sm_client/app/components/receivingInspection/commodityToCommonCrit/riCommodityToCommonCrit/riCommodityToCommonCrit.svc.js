// LINT_TAG CD6DC6FBFC211A2DD9A24FFB744E4DB4EE58F0AB8EA2B3371E6784B273E27A23
'use strict';
import $log from 'hlog';

class RiCommodityToCommonCritService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getCommodityToCommonCritListGridColumns(lang) {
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
                "alignment": 'center',
                "dataField": 'critCodeOrder',
                "caption":   lang.DISPLAY_ORDER,
                "sortOrder": 'asc',
                "visible":   false,
                "cssClass":  'readonly',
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

    saveCommodityToCommonCritData(request) {
        return this.dataService.riCommodityToCommonCritSaveOrUpdate(request).then(result => result.data);
    }

    getCommodityToCommonCriteriaList(request) {
        return this.dataService.getRiCommodityToCommonCritRelList(request).then(result => result.data);
    }

    static factory (dataService) {
        return new RiCommodityToCommonCritService(dataService);
    }
}

RiCommodityToCommonCritService.factory.$inject = [ 'dataService' ];
export default RiCommodityToCommonCritService;

