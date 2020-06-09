// LINT_TAG CFBDF396FD0DC2D5F619249F80782F8663D010129F40BBA59A0A8190C0925B60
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

