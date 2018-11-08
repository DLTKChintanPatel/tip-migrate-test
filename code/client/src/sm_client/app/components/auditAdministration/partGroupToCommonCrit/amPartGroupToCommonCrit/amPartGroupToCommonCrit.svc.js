// LINT_TAG C3A518A5FF708AE39D32E576293DEAE63B1705DF1D69088A2654C9B82E094EB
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

			
