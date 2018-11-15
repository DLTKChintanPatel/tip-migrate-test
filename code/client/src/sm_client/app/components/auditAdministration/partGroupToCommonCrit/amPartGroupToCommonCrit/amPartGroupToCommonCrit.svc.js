// LINT_TAG C8C8B6F3BA289449A17DB72DDB2FAEFDB2C42ACB295A72ED74F0E23BB700A6AB
'use strict';
import $log from 'hlog';

class AmPartGroupToCommonCritService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    getPartGroupToCommonCritListGridColumns(lang){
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
        return columns

    }

    saveAMPartGroupToCommonCritData(request){
        return this.dataService.saveAMPartGroupToCommonCritData(request).then(result => result.data);
    }

    getAMPartGroupToCommonCriteriaList(request){
        return this.dataService.getAMPartGroupToCommonCriteriaList(request).then(result => result.data);
    }

    static factory (dataService) {
        return new AmPartGroupToCommonCritService(dataService);
    }
}

AmPartGroupToCommonCritService.factory.$inject = ['dataService'];
export default AmPartGroupToCommonCritService;

			
