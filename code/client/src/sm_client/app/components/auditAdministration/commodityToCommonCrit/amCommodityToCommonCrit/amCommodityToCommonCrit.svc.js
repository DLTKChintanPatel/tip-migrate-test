// LINT_TAG A85F738B6A3EBFC287FB31D8C410A4C5F6B2961EA588BDCFD5B81A66C6A039F7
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

			
