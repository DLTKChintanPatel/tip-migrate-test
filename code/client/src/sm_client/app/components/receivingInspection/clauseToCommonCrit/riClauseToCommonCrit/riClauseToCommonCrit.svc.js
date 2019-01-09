// LINT_TAG 813C634BBFA4A2DAC7BB0270AC6590B37AEA9A22A66E149276EF2464DDD2848C
'use strict';
import $log from 'hlog';

class RiClauseToCommonCritService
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
        return new RiClauseToCommonCritService(dataService);
    }
}

RiClauseToCommonCritService.factory.$inject = ['dataService'];
export default RiClauseToCommonCritService;

			
