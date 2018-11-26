// LINT_TAG 7CC2DA027DA4696C9D7EF5DAABB25789B5EC495B8B09C40DD766EFBD0D5A964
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

			
