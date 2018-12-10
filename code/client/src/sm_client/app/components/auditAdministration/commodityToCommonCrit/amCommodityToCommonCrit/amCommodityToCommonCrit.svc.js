// LINT_TAG 878F567B46F08DE65F61CF01D3F205B78D25BBD15663DCE6AD8895076865B88A
'use strict';
import $log from 'hlog';

class AmCommodityToCommonCritService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    getCommodityToCommonCritListGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'critCode',
                caption: lang.COMMON_CRITERIA_CODE
            }, 
            {
                alignment: 'center',
                dataField: 'critDesc',
                caption: lang.DESCRIPTION
            }, 
            {
                alignment: 'center',
                dataField: 'critCodeOrder',
                caption: lang.DISPLAY_ORDER,
                sortOrder: 'asc',
                visible: false
            }, 
            {
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption: lang.ORIGINATING_BUSINESS_UNIT
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                caption: lang.DATE_REVISED,
                dataType: 'date',
                format: 'M/d/yyyy'
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY
            }
        ];
        return columns;

    }

    saveCommodityToCommonCritData(request){
        return this.dataService.saveCommodityToCommonCritData(request).then(result => result.data);
    }

    getCommodityToCommonCriteriaList(request){
        return this.dataService.getCommodityToCommonCriteriaList(request).then(result => result.data);
    }

    static factory (dataService) {
        return new AmCommodityToCommonCritService(dataService);
    }
}

AmCommodityToCommonCritService.factory.$inject = ['dataService'];
export default AmCommodityToCommonCritService;

			
