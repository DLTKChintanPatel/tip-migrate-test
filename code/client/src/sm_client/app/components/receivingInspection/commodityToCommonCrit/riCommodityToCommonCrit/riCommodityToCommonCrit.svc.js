// LINT_TAG 8F2E1210DC538BF84FE1331EF2F2E7D38361CBA442900D5ACE6CDD5231BEF05A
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
                dataField: 'dateRevised',
                caption: lang.DATE_REVISED,
                dataType: 'date',
                format: 'M/d/yyyy'
            },
            {
                alignment: 'center',
                dataField: 'revisedBy',
                caption: lang.REVISED_BY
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

			
