// LINT_TAG 8FE7D40E85514AE456D6F9E948839C6EAE4217A5160312925F9F592B499E0209
'use strict';
import $log from 'hlog';

class OperationToCommonCriteriaService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getIpCommToCommonCriteria ( params ) {
        return this.dataService.getIpCommToCommonCriteria( params ).then( result => result.data );
    }

    getIpCommodityToCommonCriteriaList ( params ) {
        return this.dataService.getIpCommodityToCommonCriteriaList( params ).then( result => result.data );
    }

    saveOrUpdateIpCommToCommonCriteria ( params ) {
        return this.dataService.saveOrUpdateIpCommToCommonCriteria( params ).then( result => result.data );
    }

    saveMultipleIpCommToCommonCriteria ( params ) {
        return this.dataService.saveMultipleIpCommToCommonCriteria( params ).then( result => result.data );
    }

    deleteIpCommToCommonCriteria ( params ) {
        return this.dataService.deleteIpCommToCommonCriteria( params ).then( result => result.data );
    }

    getCriteriaGridColumns ( lang, $scope, $compile ) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'critCode',
                "allowEditing": false,
                "caption":      lang.COMMON_CRITERIA_CODE,
            },
            {
                "alignment":    'center',
                "dataField":    'description',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'critCodeOrder',
                "allowEditing": true,
                "caption":      lang.DISPLAY_ORDER
            },
            {
                "alignment":    'center',
                "dataField":    'operationCode',
                "allowEditing": true,
                "caption":      lang.OPERATION_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'warehouse',
                "caption":   lang.WAREHOUSE
            },
            {
                "alignment":    'center',
                "dataField":    'revisedBy',
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateRevised',
                "dataType":     'date',
                "caption":      lang.DATE_REVISED,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'originatingBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
        ];
        return columns;
    }

    static factory ( dataService ) {
        return new OperationToCommonCriteriaService( dataService );
    }
}

OperationToCommonCriteriaService.factory.$inject = [ 'dataService' ];
export default OperationToCommonCriteriaService;
