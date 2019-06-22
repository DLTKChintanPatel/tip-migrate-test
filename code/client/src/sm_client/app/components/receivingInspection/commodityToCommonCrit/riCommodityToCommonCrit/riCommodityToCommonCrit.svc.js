// LINT_TAG E0F1F83E0016B3EE2D50AEBF56622D9EFBD6D3DF4E550056C63EF7B26F90EAE6
'use strict';
import $log from 'hlog';

class RiCommodityToCommonCritService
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
                caption: lang.DESCRIPTION,
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'critCodeOrder',
                caption: lang.DISPLAY_ORDER,
                sortOrder: 'asc',
                visible: false,
                allowEditing: false
            }, 
            {
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption: lang.ORIGINATING_BUSINESS_UNIT,
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT,
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'dateRevised',
                caption: lang.DATE_REVISED,
                dataType: 'date',
                format: 'M/d/yyyy',
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'revisedBy',
                caption: lang.REVISED_BY,
                allowEditing: false
            }
        ];
        return columns;

    }

    saveCommodityToCommonCritData(request){
        return this.dataService.riCommodityToCommonCritSaveOrUpdate(request).then(result => result.data);
    }

    getCommodityToCommonCriteriaList(request){
        return this.dataService.getRiCommodityToCommonCritRelList(request).then(result => result.data);
    }

    static factory (dataService) {
        return new RiCommodityToCommonCritService(dataService);
    }
}

RiCommodityToCommonCritService.factory.$inject = ['dataService'];
export default RiCommodityToCommonCritService;

			
