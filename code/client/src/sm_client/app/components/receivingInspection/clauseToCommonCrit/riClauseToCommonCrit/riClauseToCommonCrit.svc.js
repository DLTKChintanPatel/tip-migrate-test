// LINT_TAG 184E9DBC1787F9A897B73794FFB8E696FACA9E73C9E8B8717D33EB6D194E524E
'use strict';
import $log from 'hlog';

class RiClauseToCommonCritService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    getClauseToCommonCritListGridColumns(lang){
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
                 dataField: 'appliesToCertify',
                 caption: lang.CERTIFIED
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
                dataField: 'dateRevised',
                caption: lang.DATE_REVISED,
                dataType: 'date',
                format: 'M/d/yyyy'
            },
            {
                alignment: 'center',
                dataField: 'revisedBy',
                caption: lang.REVISED_BY
            }
        ];
        return columns;

    }

    saveClauseToCommonCritData(request){
        return this.dataService.riClauseToCommonCritSaveOrUpdate(request).then(result => result.data);
    }

    getRiClauseToCommonCritRelList(request){
        return this.dataService.getRiClauseToCommonCritRelList(request).then(result => result.data);
    }

    static factory (dataService) {
        return new RiClauseToCommonCritService(dataService);
    }
}

RiClauseToCommonCritService.factory.$inject = ['dataService'];
export default RiClauseToCommonCritService;

			
