// LINT_TAG 9F449D8B61AFFCC696711169D1EDA18AF6DC7834AD75DC1BD0678464F7ED9C27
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

			
