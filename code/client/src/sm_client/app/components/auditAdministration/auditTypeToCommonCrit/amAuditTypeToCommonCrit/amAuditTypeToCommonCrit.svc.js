'use strict';
import $log from 'hlog';

class AmAuditTypeToCommonCritService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    getAuditTypeToCommonCritListGridColumns(){
        let columns = [
            {
                alignment: 'center',
                dataField: 'critCode',
                caption: 'Common Criteria Code'
            }, 
            {
                alignment: 'center',
                dataField: 'critDesc',
                caption: 'Description'
            }, 
            {
                alignment: 'center',
                dataField: 'critCodeOrder',
                caption: 'Display Order',
                sortOrder: 'asc',
                visible: false
            }, 
            {
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption: 'Originating Business Unit'
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: 'Business Unit'
            }
        ];
        return columns

    }

    getCommonCritListGridColumns(){
        let columns = [
            {
                alignment: 'center',
                dataField: 'critCode',
                caption: 'Common Criteria Code'
            }, 
            {
                alignment: 'center',
                dataField: 'critDesc',
                caption: 'Description'
            }, 
            {
                alignment: 'center',
                dataField: 'passFailRequired',
                caption: 'Pass or Fail Required'
            }, 
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: 'Business Unit'
            }
        ];
        return columns

    }

    saveAuditTypeToCommonCritData(request){
        return this.dataService.saveAuditTypeToCommonCritData(request).then(result => result.data);
    }

    findCommonCritForAudit(request){
        return this.dataService.findCommonCritForAudit(request).then(result => result.data);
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

			
