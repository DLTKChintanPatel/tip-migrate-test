// LINT_TAG 9D38AEE48E401B3DD1F89257CC3B6D5ED281B28A30746F76F16D5C38F3E71787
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

			
