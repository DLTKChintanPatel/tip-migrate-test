// LINT_TAG D373479163252BEABE58D07CA1BFD6FF86581CAD95B9234C5D743E7FE7008BD6
'use strict';
import $log from 'hlog';
import sda  from '../../../../../../../server'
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
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang.COMMON_CRITERIA_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'description',
                "caption":   lang.DESCRIPTION,
                "cssClass":  'readonly'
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
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY,
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'dateRevised',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED,
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'originatingBusinessUnit',
                "caption":   lang.ORIGINATING_BUSINESS_UNIT,
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
                "cssClass":  'readonly'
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
