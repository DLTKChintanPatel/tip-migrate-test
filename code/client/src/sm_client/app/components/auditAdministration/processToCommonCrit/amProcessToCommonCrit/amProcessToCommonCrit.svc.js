// LINT_TAG 2D37291C87B40E795635A8DB5E585F911A7F6194F4E8813C5729E3E402D8E381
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

			
