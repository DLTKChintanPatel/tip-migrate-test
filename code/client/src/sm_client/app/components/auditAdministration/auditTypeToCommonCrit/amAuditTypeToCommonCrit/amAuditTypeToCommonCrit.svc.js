// LINT_TAG C132A98D279205E0424D23D3E013699484180A18114AE4863EDC975ABA90E51D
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
                caption: lang.COMMON_CRITERIA_CODE,
            }, 
            {
                alignment: 'center',
                dataField: 'critDesc',
                caption: lang.DESCRIPTION,
                allowEditing: false,
            }, 
            {
                alignment: 'center',
                dataField: 'critCodeOrder',
                caption: lang.DISPLAY_ORDER,
                // allowEditing: false,
                // sortOrder: 'asc',
                // visible: false
            }, 
            {
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption: lang.ORIGINATING_BUSINESS_UNIT,
                allowEditing: false,
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT,
                allowEditing: false,
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                caption: lang.DATE_REVISED,
                allowEditing: false,
                dataType: 'date',
                format: 'M/d/yyyy'
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY,
                allowEditing: false,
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

			
