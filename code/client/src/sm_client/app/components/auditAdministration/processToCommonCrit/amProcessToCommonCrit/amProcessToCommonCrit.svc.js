// LINT_TAG DD2DA7C14DDC68F2F4CF4243F3B93BC346868F7B0FC2F6B574B487C7071F47DF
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
                caption: lang.DESCRIPTION,
                allowEditing: false
            }, 
            {
                alignment: 'center',
                dataField: 'critCodeOrder',
                caption: lang.DISPLAY_ORDER,
                // sortOrder: 'asc',
                // visible: false,
                // allowEditing: false
            }, 
            {
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption: lang.ORIGINATING_BUSINESS_UNIT,
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT,
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                caption: lang.DATE_REVISED,
                dataType: 'date',
                format: 'M/d/yyyy',
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY,
                allowEditing: false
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

			
