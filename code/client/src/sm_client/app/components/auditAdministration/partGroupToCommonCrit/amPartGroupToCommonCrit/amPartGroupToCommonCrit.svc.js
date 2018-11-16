// LINT_TAG 63DE8EA75318FBF436A6D322ACC18EC9E0FA0E29A673849DA7180F0BD8632DBB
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

			
