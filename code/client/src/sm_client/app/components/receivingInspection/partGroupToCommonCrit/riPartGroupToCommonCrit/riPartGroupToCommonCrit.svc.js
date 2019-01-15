// LINT_TAG 7C507D407502267929B53902E8385B0D2FCF3E0F8307B5E2B3F2F85E9DF6F960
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
        return columns

    }

    saveRIPartGroupToCommonCritData(request){
        return this.dataService.riPartGrpToCommonCritSaveOrUpdate(request).then(result => result.data);
    }

    getRIPartGroupToCommonCriteriaList(request){
        return this.dataService.getRiPartGrpToCommonCritRelList(request).then(result => result.data);
    }

    static factory (dataService) {
        return new RiPartGroupToCommonCritService(dataService);
    }
}

RiPartGroupToCommonCritService.factory.$inject = ['dataService'];
export default RiPartGroupToCommonCritService;

			
