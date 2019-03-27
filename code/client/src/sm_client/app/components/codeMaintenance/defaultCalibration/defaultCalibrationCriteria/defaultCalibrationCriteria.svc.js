// LINT_TAG 74D1980827D591E9C8EBB4973E75575CCA8EBB880D0AC995EADB1608F5E402F3
'use strict';
import $log from 'hlog';

class OperationToCommonCriteriaService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getDefaultCalibrationCriteria ( params ) {
        return this.dataService.getDefaultCalibrationCriteria( params ).then( result => result.data );
    }

    getDefaultCalibrationCriteriaList ( params ) {
        return this.dataService.getDefaultCalibrationCriteriaList( params ).then( result => result.data );
    }

    saveOrUpdateDefaultCalibrationCriteria ( params ) {
        return this.dataService.saveOrUpdateSDefaultCalibrationCriteria( params ).then( result => result.data );
    }

    saveMultipleDefaultCalibrationCriteria ( params ) {
        return this.dataService.saveMultipleDefaultCalibrationCriteria( params ).then( result => result.data );
    }

    deleteDefaultCalibrationCriteria ( params ) {
        return this.dataService.deleteDefaultCalibrationCriteria( params ).then( result => result.data );
    }

    getCriteriaGridColumns ( lang, $scope, $compile ) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'critCode',
                "allowEditing": false,
                "caption":      lang.SPECIFIC_CRIT_CODE,
                "cssClass": "uppercase"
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
                "alignment":    'center',
                "dataField":    'revisedBy',
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateRevised',
                "caption":      lang.DATE_REVISED,
                "allowEditing": false,
                "cssClass":     'readonly',
                "dataType" : 'date'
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