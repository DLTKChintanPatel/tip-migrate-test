// LINT_TAG 30D25022A78A01A8745C9E7E8463E10E9E7C58AC84FD303F8198FA8AD4AD2F24
'use strict';
import $log from 'hlog';

class RiPartGroupToCommonCritService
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
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                caption: lang.DATE_REVISED,
                dataType: 'date',
                format: 'M/d/yyyy'
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY
            }
        ];
        return columns

    }

    saveRIPartGroupToCommonCritData(request){
        return this.dataService.saveRIPartGroupToCommonCritData(request).then(result => result.data);
    }

    getRIPartGroupToCommonCriteriaList(request){
        return this.dataService.getRIPartGroupToCommonCriteriaList(request).then(result => result.data);
    }

    static factory (dataService) {
        return new RiPartGroupToCommonCritService(dataService);
    }
}

RiPartGroupToCommonCritService.factory.$inject = ['dataService'];
export default RiPartGroupToCommonCritService;

			
