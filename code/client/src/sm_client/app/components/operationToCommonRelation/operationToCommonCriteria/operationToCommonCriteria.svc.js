'use strict';
import $log from 'hlog';

class OperationToCommonCriteriaService
{
    constructor (dataService) {
        this.dataService = dataService;
    }
    getOperationToCommonCriteria(params){
        return this.dataService.getOperationToCommonCriteria( params ).then( result => result.data );
    }

    getCriteriaGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'criteriaCode',
                caption: lang.SPECIFIC_CRIT_CODE
            },
            {
                alignment: 'center',
                dataField: 'description',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'critCodeOrder',
                caption: lang.DISPLAY_ORDER
            },
            {
                alignment: 'center',
                dataField: 'revisedBy',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'dateRevised',
                caption: lang.DATE_REVISED
            },
            {
                alignment: 'center',
                dataField: 'originatingBusinessUnit',
                caption: lang.ORIGINATING_BUSINESS_UNIT
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
        ];
        return columns;
    }
    
    static factory (dataService) {
        return new OperationToCommonCriteriaService(dataService);
    }
}

OperationToCommonCriteriaService.factory.$inject = ['dataService'];
export default OperationToCommonCriteriaService;