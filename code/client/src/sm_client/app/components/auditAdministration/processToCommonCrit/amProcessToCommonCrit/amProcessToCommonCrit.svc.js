'use strict';
import $log from 'hlog';

class AmProcessToCommonCritService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    getProcessToCommonCritListGridColumns(){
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

    saveProcessToCommonCritData(request){
        return this.dataService.saveProcessToCommonCritData(request).then(result => result.data);
    }

    findCommonCritForAudit(request){
        return this.dataService.findCommonCritForAudit(request).then(result => result.data);
    }

    getAmProcessToCommonCriteriaList(request){
        return this.dataService.getAmProcessToCommonCriteriaList(request).then(result => result.data);
    }

    static factory (dataService) {
        return new AmProcessToCommonCritService(dataService);
    }
}

AmProcessToCommonCritService.factory.$inject = ['dataService'];
export default AmProcessToCommonCritService;

			
