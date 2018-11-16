// LINT_TAG 5FAABFDD775715971FF09054B7F63FCBEE85C5BC63892A8BBED46980DA027CE5
'use strict';
import $log from 'hlog';

class AmProcessToCommonCritService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    getProcessToCommonCritListGridColumns(lang){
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

			
