// LINT_TAG C393749A83F23D0814531CD0B4FC355F1A091EA7CB3C434F3EA80A591D3EE3C8
'use strict';
import $log from 'hlog';

class AmAuditTypeToCommonCritService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    getAuditTypeToCommonCritListGridColumns(lang){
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

    saveAuditTypeToCommonCritData(request){
        return this.dataService.saveAuditTypeToCommonCritData(request).then(result => result.data);
    }

    getAuditTypeToCommonCriteriaList(request){
        return this.dataService.getAuditTypeToCommonCriteriaList(request).then(result => result.data);
    }

    static factory (dataService) {
        return new AmAuditTypeToCommonCritService(dataService);
    }
}

AmAuditTypeToCommonCritService.factory.$inject = ['dataService'];
export default AmAuditTypeToCommonCritService;

			
