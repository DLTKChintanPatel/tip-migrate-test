// LINT_TAG 39083638CFFB4F1290E7A1F8ACCADA5E022593AEF492D7A0E0CA3257A45EABFC
'use strict';
import $log from 'hlog';

class OperationToCommonCriteriaService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getSpecificCalibrationCriteria ( params ) {
        return this.dataService.getSpecificCalibrationCriteria( params ).then( result => result.data );
    }

    getSpecificCalibrationCriteriaList ( params ) {
        return this.dataService.getSpecificCalibrationCriteriaList( params ).then( result => result.data );
    }

    saveOrUpdateSpecificCalibrationCriteria ( params ) {
        return this.dataService.saveOrUpdateSpecificCalibrationCriteria( params ).then( result => result.data );
    }

    saveMultipleSpecificCalibrationCriteria ( params ) {
        return this.dataService.saveMultipleSpecificCalibrationCriteria( params ).then( result => result.data );
    }

    deleteSpecificCalibrationCriteria ( params ) {
        return this.dataService.deleteSpecificCalibrationCriteria( params ).then( result => result.data );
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